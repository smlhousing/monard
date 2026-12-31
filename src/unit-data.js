export const MAX_UNIT_REQUEST_BYTES = 512 * 1024;

export const UNIT_STATUSES = ['available', 'hold', 'sold', 'hold_developer'];

export const UNIT_STATUS_META = {
  available: { label: 'Available', simulatable: true },
  hold: { label: 'Hold', simulatable: true },
  sold: { label: 'Sold', simulatable: false },
  hold_developer: { label: 'Hold Developer', simulatable: false }
};

export function isSimulatableUnit(unit) {
  return Boolean(
    unit &&
    (unit.status === 'available' || unit.status === 'hold') &&
    Number.isSafeInteger(unit.price) &&
    unit.price > 0
  );
}

export function sortUnits(units) {
  return [...units].sort((a, b) => {
    const blokCmp = a.blok.localeCompare(b.blok, 'id', { numeric: true, sensitivity: 'base' });
    if (blokCmp !== 0) return blokCmp;
    return a.no - b.no;
  });
}

export function validateUnits(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > 1000) {
    throw new Error('Daftar harus berupa array JSON berisi 1–1.000 unit.');
  }

  const codes = new Set();
  const normalized = input.map((unit, index) => {
    if (!unit || typeof unit !== 'object' || Array.isArray(unit)) {
      throw new Error(`Unit ke-${index + 1} harus berupa objek JSON.`);
    }

    const kode = typeof unit.kode === 'string' ? unit.kode.trim() : '';
    const blok = typeof unit.blok === 'string' ? unit.blok.trim() : '';
    const { no, lb, lt, price } = unit;
    const subsidiKpr = unit.subsidi_kpr ?? 0;
    const rawStatus = typeof unit.status === 'string' ? unit.status.trim() : '';
    const status = rawStatus || (price === 0 ? 'hold_developer' : 'available');

    if (!kode || kode.length > 64 || !blok || blok.length > 64) {
      throw new Error(`Unit ke-${index + 1}: kode dan blok wajib diisi (maks. 64 karakter).`);
    }
    if (!UNIT_STATUSES.includes(status)) {
      throw new Error(`Unit ${kode}: status tidak valid.`);
    }
    if (!Number.isSafeInteger(no) || no < 1 || !Number.isFinite(lb) || lb <= 0 ||
        !Number.isFinite(lt) || lt <= 0 || !Number.isSafeInteger(price) || price < 0) {
      throw new Error(`Unit ${kode}: nomor harus bilangan bulat positif, luas angka positif, dan harga minimal Rp 0.`);
    }
    if ((status === 'available' || status === 'hold') && price <= 0) {
      throw new Error(`Unit ${kode}: harga price list wajib lebih dari Rp 0 untuk status Available atau Hold.`);
    }
    if (!Number.isFinite(subsidiKpr) || subsidiKpr < 0 || subsidiKpr > 1) {
      throw new Error(`Unit ${kode}: subsidi KPR harus antara 0% dan 100%.`);
    }
    if (codes.has(kode.toUpperCase())) throw new Error(`Kode unit ${kode} muncul lebih dari sekali.`);
    codes.add(kode.toUpperCase());
    return { kode, blok, no, lb, lt, price, subsidi_kpr: subsidiKpr, status };
  });

  return sortUnits(normalized);
}
