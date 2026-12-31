export const PAYMENT_METHODS = [
  { id: 'Cash Keras', label: 'Cash Keras', tag: 'Lunas 30 Hari' },
  { id: 'KPR DP 10%', label: 'KPR DP 10%', tag: 'Plafon KPR 90%' },
  { id: 'KPR DP Subsidi', label: 'KPR DP Subsidi', tag: 'Plafon KPR 90%' },
  { id: 'Cash Bertahap 12x', label: 'Cash Bertahap 12x', tag: '12 Bulan' }
];

export const DEFAULT_PROMO = {
  period: '2026-10',
  giftName: 'iPhone 18 Pro Max',
  conversionBps: 100,
  discounts: {
    'Cash Keras': 1550,
    'KPR DP 10%': 1500,
    'KPR DP Subsidi': 300,
    'Cash Bertahap 12x': 1000
  }
};

export function validatePromo(input) {
  if (typeof input?.period !== 'string' || !/^20\d{2}-(0[1-9]|1[0-2])$/.test(input.period)) {
    throw new Error('Isi periode promo dengan bulan dan tahun yang valid.');
  }
  const giftName = typeof input.giftName === 'string' ? input.giftName.trim() : '';
  if (!giftName || giftName.length > 100 || /[\r\n]/.test(giftName)) {
    throw new Error('Isi nama hadiah dalam satu baris (maksimal 100 karakter).');
  }
  const { conversionBps } = input;
  if (!isDiscount(conversionBps)) throw new Error('Isi persen konversi hadiah antara 0 dan 100.');
  const discounts = Object.fromEntries(PAYMENT_METHODS.map(({ id }) => {
    const amount = input.discounts?.[id];
    if (!isDiscount(amount)) throw new Error(`Isi diskon ${id} antara 0 dan 100.`);
    if (amount + conversionBps >= 10000) {
      throw new Error(`Total diskon ${id} dan konversi hadiah harus di bawah 100%.`);
    }
    return [id, amount];
  }));
  return { period: input.period, giftName, conversionBps, discounts };
}

function isDiscount(amount) {
  return Number.isInteger(amount) && amount >= 0 && amount <= 10000;
}
