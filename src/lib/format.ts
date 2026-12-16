const cfa = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "XOF",
  maximumFractionDigits: 0,
});

/** Formate un montant en francs CFA (XOF, sans sous-unité) : 8000 -> « 8 000 F CFA ». */
export function formatPrice(amount: number) {
  return cfa.format(amount);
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
