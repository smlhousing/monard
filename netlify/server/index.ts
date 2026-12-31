import { verifyRequestOrigin } from '@netlify/identity';
import type { Config, Context } from '@netlify/server';
import { and, eq } from 'drizzle-orm';
import { db } from '../../db/index.js';
import { promoSettings, unitLists } from '../../db/schema.js';
import { hasAdminRole } from '../../src/admin-role.js';
import { DEFAULT_PROMO, validatePromo } from '../../src/promo-config.js';
import { MAX_UNIT_REQUEST_BYTES, validateUnits } from '../../src/unit-data.js';

const activeId = 'active';

function reply(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

function getCandidateJwts(request: Request, context: Context): string[] {
  const candidates: string[] = [];
  const add = (value: string | null | undefined) => {
    const trimmed = value?.trim();
    if (trimmed && !candidates.includes(trimmed)) candidates.push(trimmed);
  };

  add(request.headers.get('x-netlify-identity-token'));

  const authHeader = request.headers.get('authorization');
  if (authHeader && /^Bearer\s+/i.test(authHeader)) {
    add(authHeader.replace(/^Bearer\s+/i, ''));
  }

  add(context.cookies.get('nf_jwt'));

  const rawCookie = request.headers.get('cookie') ?? '';
  for (const part of rawCookie.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const name = part.slice(0, eqIdx).trim();
    if (name !== 'nf_jwt') continue;
    const rawVal = part.slice(eqIdx + 1).trim();
    try {
      add(decodeURIComponent(rawVal));
    } catch {
      add(rawVal);
    }
  }

  return candidates;
}

async function checkAdmin(request: Request, context: Context) {
  const jwts = getCandidateJwts(request, context);
  if (jwts.length === 0) return 401;
  const siteUrl = context.site.url ?? process.env.URL;
  if (!siteUrl) return 503;
  const identityUrl = new URL('/.netlify/identity/user', siteUrl);
  identityUrl.protocol = 'https:';

  for (const jwt of jwts) {
    const response = await fetch(identityUrl, {
      headers: { Authorization: `Bearer ${jwt}` },
      redirect: 'error',
      signal: AbortSignal.timeout(5000)
    });
    if (response.status === 401 || response.status === 403) continue;
    if (!response.ok) return 503;
    const roles = (await response.json()).app_metadata?.roles;
    return hasAdminRole(roles) ? 200 : 403;
  }

  return 401;
}

async function requireAdminWrite(request: Request, context: Context, forbiddenMessage: string) {
  try {
    verifyRequestOrigin(request, { allowedOrigins: [context.url.origin] });
  } catch {
    return reply({ error: 'Permintaan harus berasal dari situs ini.' }, 403);
  }

  const access = await checkAdmin(request, context).catch(() => 503);
  if (access === 401) return reply({ error: 'Sesi berakhir. Masuk kembali sebagai admin.' }, access);
  if (access === 403) return reply({ error: forbiddenMessage }, access);
  if (access !== 200) return reply({ error: 'Layanan login belum tersedia. Coba lagi.' }, access);
  return null;
}

async function handlePromo(request: Request, context: Context) {
  try {
    if (request.method === 'GET') {
      const [row] = await db.select().from(promoSettings).where(eq(promoSettings.id, activeId));
      return reply(row?.configuration ?? DEFAULT_PROMO);
    }
    if (request.method !== 'PUT') return reply({ error: 'Metode tidak didukung.' }, 405, { Allow: 'GET, PUT' });

    const denied = await requireAdminWrite(request, context, 'Hanya admin yang bisa menyimpan promo.');
    if (denied) return denied;

    const input = await request.json().catch(() => null);
    let configuration: ReturnType<typeof validatePromo>;
    try {
      configuration = validatePromo(input);
    } catch (error) {
      return reply({ error: (error as Error).message }, 400);
    }
    await db.insert(promoSettings).values({ id: activeId, configuration })
      .onConflictDoUpdate({ target: promoSettings.id, set: { configuration } });
    return reply(configuration);
  } catch {
    return reply({ error: 'Promo belum bisa dimuat atau disimpan. Coba lagi.' }, 503);
  }
}

async function readUnitList(id: string) {
  const [list] = await db.select({ units: unitLists.units, revision: unitLists.revision })
    .from(unitLists).where(eq(unitLists.id, id));
  if (!list) throw new Error('Daftar unit belum tersedia.');
  return list;
}

async function handleUnits(request: Request, context: Context) {
  try {
    if (request.method === 'GET') return reply(await readUnitList(activeId));
    if (request.method !== 'PUT') return reply({ error: 'Metode tidak didukung.' }, 405, { Allow: 'GET, PUT' });

    const denied = await requireAdminWrite(request, context, 'Hanya admin yang bisa mengubah daftar unit.');
    if (denied) return denied;

    if (Number(request.headers.get('Content-Length')) > MAX_UNIT_REQUEST_BYTES) {
      return reply({ error: 'Ukuran daftar unit maksimal 512 KB.' }, 413);
    }
    const body = await request.text();
    if (Buffer.byteLength(body) > MAX_UNIT_REQUEST_BYTES) {
      return reply({ error: 'Ukuran daftar unit maksimal 512 KB.' }, 413);
    }

    let input;
    try {
      input = JSON.parse(body);
    } catch {
      return reply({ error: 'Format JSON tidak valid.' }, 400);
    }
    if (!Number.isInteger(input?.revision) || input.revision < 1 || input.revision >= 2147483647) {
      return reply({ error: 'Versi daftar tidak valid. Muat ulang daftar unit.' }, 400);
    }

    let units: ReturnType<typeof validateUnits>;
    if (input.reset === true) {
      units = (await readUnitList('default')).units;
    } else {
      try {
        units = validateUnits(input.units);
      } catch (error) {
        return reply({ error: (error as Error).message }, 400);
      }
    }

    const [saved] = await db.update(unitLists).set({ units, revision: input.revision + 1 })
      .where(and(eq(unitLists.id, activeId), eq(unitLists.revision, input.revision)))
      .returning({ units: unitLists.units, revision: unitLists.revision });
    if (!saved) return reply({ error: 'Daftar sudah berubah. Muat ulang daftar sebelum mengubahnya lagi.' }, 409);

    return reply(saved);
  } catch {
    return reply({ error: 'Daftar unit belum bisa dimuat atau disimpan. Coba lagi.' }, 503);
  }
}

export default function handleRequest(request: Request, context: Context) {
  if (context.url.pathname === '/api/promo') return handlePromo(request, context);
  if (context.url.pathname === '/api/units') return handleUnits(request, context);
  return reply({ error: 'Halaman tidak ditemukan.' }, 404);
}

export const config: Config = { path: ['/api/promo', '/api/units'] };
