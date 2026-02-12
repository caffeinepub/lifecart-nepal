export function calculateDiscount(comparePrice: number, price: number): number {
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function formatPrice(price: number): string {
  return `NPR ${price.toFixed(2)}`;
}

export function getEffectiveComparePrice(price: number, comparePrice?: number): number {
  return comparePrice || price * 2.5;
}
