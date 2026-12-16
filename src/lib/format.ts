const euro = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

/** Formate un montant exprimé en centimes. */
export function formatPrice(cents: number) {
  return euro.format(cents / 100);
}

export function pluralize(count: number, one: string, many: string) {
  return `${count} ${count > 1 ? many : one}`;
}

export const typeLabels = {
  noir: "Noir",
  lait: "Lait",
  blanc: "Blanc",
  assortiment: "Assortiment",
} as const;
