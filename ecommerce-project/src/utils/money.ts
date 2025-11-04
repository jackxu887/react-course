export function formatMoney(amountCents : number) {
  const dollars = Math.abs(amountCents / 100).toFixed(2);
  return amountCents < 0 ? `-$${dollars}` : `$${dollars}`;
}
