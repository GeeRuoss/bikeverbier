import type { Lang } from './site';

// Prix publics par personne. Le premier participant peut demander un voyage privé.
const groupPrices = [
  { size: 1, price: null },
  { size: 2, price: 6720 },
  { size: 3, price: 5860 },
  { size: 4, price: 5040 },
  { size: 5, price: 4720 },
  { size: 6, price: 4480 },
  { size: 7, price: 4160 },
] as const;
const currency = 'CHF';
const lowest = groupPrices[6];

export function money(amount: number, lang: Lang) {
  const digits = amount.toLocaleString(lang === 'en' ? 'en-GB' : 'de-CH').replaceAll("'", '’');
  return lang === 'fr' ? `${digits} ${currency}` : `${currency} ${digits}`;
}

export const TRIP = {
  year: 2027,
  currency,
  groupPrices,
  price: lowest.price,
  defaultSize: lowest.size,
  priceLabel: money(lowest.price, 'fr'),
  priceLabelEn: money(lowest.price, 'en'),
  priceLabelDe: money(lowest.price, 'de'),
  film: '4ukFqHzGKEI',
} as const;
