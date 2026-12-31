import {
  acceptInvite, getUser, handleAuthCallback, login, logout,
  refreshSession, requestPasswordRecovery, updateUser
} from '@netlify/identity';
import { hasAdminRole } from './admin-role.js';
import { DEFAULT_PROMO, PAYMENT_METHODS, validatePromo } from './promo-config.js';

export { DEFAULT_PROMO, PAYMENT_METHODS } from './promo-config.js';
export { SITEPLAN_ISLANDS, SITEPLAN_PLOTS, SITEPLAN_VIEWBOX } from './siteplan-data.js';
export { UNIT_STATUS_META, UNIT_STATUSES, isSimulatableUnit, validateUnits } from './unit-data.js';
export { refreshSession };

export async function getAdminAuthHeaders() {
  const refreshed = await refreshSession().catch(() => null);
  let token = typeof refreshed === 'string' && refreshed ? refreshed : null;
  if (!token) {
    try {
      const stored = JSON.parse(window.localStorage.getItem('gotrue.user') || 'null');
      token = stored?.token?.access_token || null;
    } catch {
      token = null;
    }
  }
  return token ? { 'X-Netlify-Identity-Token': token } : {};
}

const byId = id => document.getElementById(id);
const formatPeriod = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export function promoPeriodLabel(period) {
  return formatPeriod.format(new Date(`${period}-01T00:00:00Z`));
}

export function initializePromo({ applyPromo, openLogin, onAdminChange, onLogout, notify }) {
  const editor = byId('promo-editor');
  const fields = byId('promo-fields');
  const publishButton = byId('promo-publish');
  const publishHint = byId('promo-publish-hint');
  const period = byId('promo-period');
  const gift = byId('promo-gift');
  const conversion = byId('promo-conversion');
  const activeLabel = byId('promo-active-label');
  const saveStatus = byId('promo-save-status');
  const loginButton = byId('tab-login');
  const loginForm = byId('promo-login');
  const logoutButton = byId('promo-logout');
  const passwordForm = byId('promo-set-password');
  const authStatus = byId('promo-auth-status');
  const loadBanner = byId('promo-load-banner');
  const loadStatus = byId('promo-load-status');
  const retry = byId('promo-retry');
  let user = null;
  let pendingPassword = null;
  let verified = false;
  let saving = false;

  const discountInputs = Object.fromEntries(PAYMENT_METHODS.map(({ id, label }) => {
    const field = document.createElement('label');
    field.className = 'block text-xs font-semibold text-slate-700';
    field.textContent = label;
    const input = document.createElement('input');
    Object.assign(input, { type: 'number', min: '0', max: '100', step: '0.01', required: true });
    input.className = 'mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900';
    field.append(input);
    byId('promo-discount-fields').append(field);
    return [id, input];
  }));

  function showActive(promo) {
    period.value = promo.period;
    gift.value = promo.giftName;
    conversion.value = promo.conversionBps / 100;
    for (const [id, input] of Object.entries(discountInputs)) input.value = promo.discounts[id] / 100;
    activeLabel.textContent = verified ? `${promoPeriodLabel(promo.period)} · ${promo.giftName}` : 'Promo aktif belum terverifikasi';
    applyPromo(promo, verified);
  }

  const isAdmin = () => hasAdminRole(user?.roles);

  function renderEditor() {
    fields.disabled = !verified || saving || !isAdmin() || Boolean(pendingPassword);
    publishButton.disabled = fields.disabled;
    publishHint.textContent = !verified ? 'Promo aktif harus berhasil dimuat sebelum kolom bisa diedit.'
      : 'Berlaku langsung saat dipublikasikan.';
  }

  function renderAuth(message) {
    loginForm.classList.toggle('hidden', Boolean(user || pendingPassword));
    loginButton.classList.toggle('hidden', Boolean(user) && !pendingPassword);
    logoutButton.classList.toggle('hidden', !user || Boolean(pendingPassword));
    passwordForm.classList.toggle('hidden', !pendingPassword);
    renderEditor();
    authStatus.textContent = message ?? (isAdmin() ? 'Anda masuk sebagai admin.' : user
      ? 'Akun ini tidak memiliki akses admin. Keluar untuk memakai akun lain.' : 'Master Data Unit dan Promo Bulanan hanya bisa dibuka oleh admin.');
    onAdminChange(isAdmin() && !pendingPassword);
  }

  async function loadPromo() {
    loadBanner.classList.remove('hidden');
    retry.classList.add('hidden');
    loadStatus.textContent = 'Memuat promo aktif…';
    try {
      const response = await fetch('/api/promo', { cache: 'no-store' });
      if (!response.ok) throw new Error();
      const promo = validatePromo(await response.json());
      verified = true;
      showActive(promo);
      loadBanner.classList.add('hidden');
    } catch {
      verified = false;
      showActive(DEFAULT_PROMO);
      loadStatus.textContent = 'Promo aktif tidak bisa dimuat. Kalkulator menampilkan contoh bawaan; penawaran belum bisa dibagikan.';
      retry.classList.remove('hidden');
    } finally {
      renderEditor();
    }
  }

  retry.addEventListener('click', loadPromo);
  loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    const button = event.submitter;
    if (button?.disabled) return;
    if (button) button.disabled = true;
    try {
      user = await login(byId('promo-email').value.trim(), byId('promo-password').value);
      loginForm.reset();
      saveStatus.textContent = '';
      renderAuth();
    } catch {
      authStatus.textContent = 'Tidak bisa masuk. Periksa email dan kata sandi, lalu coba lagi.';
    } finally {
      if (button) button.disabled = false;
    }
  });

  logoutButton.addEventListener('click', async () => {
    try {
      await logout();
      user = null;
      renderAuth();
      onLogout();
    } catch {
      notify('Tidak bisa keluar. Coba lagi.');
    }
  });

  byId('promo-recover').addEventListener('click', async event => {
    const email = byId('promo-email');
    if (!email.reportValidity()) return;
    const button = event.currentTarget;
    button.disabled = true;
    try {
      await requestPasswordRecovery(email.value.trim());
      authStatus.textContent = 'Jika akun terdaftar, tautan pemulihan dikirim ke email tersebut.';
    } catch {
      authStatus.textContent = 'Tidak bisa meminta tautan pemulihan. Coba lagi.';
    } finally {
      button.disabled = false;
    }
  });

  passwordForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!pendingPassword) return;
    const button = event.submitter;
    if (button?.disabled) return;
    if (button) button.disabled = true;
    try {
      const password = byId('promo-new-password').value;
      user = pendingPassword.type === 'invite'
        ? await acceptInvite(pendingPassword.token, password)
        : await updateUser({ password });
      pendingPassword = null;
      passwordForm.reset();
      renderAuth();
    } catch {
      authStatus.textContent = 'Kata sandi tidak bisa disimpan. Periksa kembali atau minta tautan baru.';
    } finally {
      if (button) button.disabled = false;
    }
  });

  editor.addEventListener('submit', async event => {
    event.preventDefault();
    if (publishButton.disabled) return;
    let promo;
    try {
      promo = validatePromo({
        period: period.value,
        giftName: gift.value,
        conversionBps: conversion.value === '' ? NaN : Math.round(conversion.valueAsNumber * 100),
        discounts: Object.fromEntries(Object.entries(discountInputs).map(([id, input]) => [id, Math.round(input.valueAsNumber * 100)]))
      });
    } catch (error) {
      saveStatus.textContent = error.message;
      return;
    }

    saving = true;
    renderEditor();
    saveStatus.textContent = 'Mempublikasikan promo…';
    try {
      const authHeaders = await getAdminAuthHeaders();
      const response = await fetch('/api/promo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(promo)
      });
      const result = await response.json();
      if (!response.ok) {
        saveStatus.textContent = result.error || 'Promo tidak bisa dipublikasikan.';
        if (response.status === 401 || response.status === 403) {
          try { await logout(); } catch {}
          user = null;
          renderAuth('Masuk kembali dengan akun admin.');
        }
        return;
      }
      showActive(validatePromo(result));
      saveStatus.textContent = 'Promo dipublikasikan dan berlaku untuk semua unit.';
    } catch {
      saveStatus.textContent = 'Promo tidak bisa dipublikasikan. Coba lagi.';
    } finally {
      saving = false;
      renderEditor();
    }
  });

  async function restoreSession() {
    try {
      const callback = await handleAuthCallback();
      if (callback?.type === 'invite' || callback?.type === 'recovery') {
        pendingPassword = callback;
        openLogin();
        renderAuth('Buat kata sandi untuk melanjutkan.');
        return;
      }
    } catch {
      openLogin();
      renderAuth('Tautan admin tidak valid atau sudah kedaluwarsa.');
      return;
    }
    user = await getUser().catch(() => null);
    renderAuth();
  }

  showActive(DEFAULT_PROMO);
  loadPromo();
  restoreSession();
}
