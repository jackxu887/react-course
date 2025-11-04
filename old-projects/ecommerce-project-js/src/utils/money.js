export function formatMoney(amountCents) {
  const dollars = Math.abs(amountCents / 100).toFixed(2);
  return amountCents < 0 ? `-$${dollars}` : `$${dollars}`;
}
