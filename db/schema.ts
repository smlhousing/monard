import { integer, jsonb, pgTable, text } from 'drizzle-orm/pg-core';
import type { validatePromo } from '../src/promo-config.js';
import type { validateUnits } from '../src/unit-data.js';

export const promoSettings = pgTable('promo_settings', {
  id: text().primaryKey(),
  configuration: jsonb().$type<ReturnType<typeof validatePromo>>().notNull()
});

export const unitLists = pgTable('unit_lists', {
  id: text().primaryKey(),
  revision: integer().notNull(),
  units: jsonb().$type<ReturnType<typeof validateUnits>>().notNull()
});

// Tidak dipakai sejak tab Siteplan & Stok dilepas sementara; data disimpan untuk dipakai lagi.
export const unitStock = pgTable('unit_stock', {
  kode: text().primaryKey(),
  status: text().$type<'available' | 'sold' | 'hold'>().notNull()
});
