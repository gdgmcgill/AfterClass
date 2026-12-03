export type PriceRange = {
  priceMin: number | null;
  priceMax: number | null;
};

function formatDollars(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
}

export function formatPriceRange({ priceMin, priceMax }: PriceRange): string | null {
  if (priceMin === null) {
    return null;
  }
  if (priceMax === null) {
    return `$${formatDollars(priceMin)}+`;
  }
  if (priceMax === 0) {
    return 'Free';
  }
  if (priceMin === priceMax) {
    return `$${formatDollars(priceMin)}`;
  }
  return `$${formatDollars(priceMin)}–${formatDollars(priceMax)}`;
}

export function describePriceRange({ priceMin, priceMax }: PriceRange): string | null {
  if (priceMin === null) {
    return null;
  }
  if (priceMax === null) {
    return `${formatDollars(priceMin)} dollars or more per person`;
  }
  if (priceMax === 0) {
    return 'Free';
  }
  if (priceMin === priceMax) {
    return `${formatDollars(priceMin)} dollars per person`;
  }
  return `From ${formatDollars(priceMin)} to ${formatDollars(priceMax)} dollars per person`;
}
