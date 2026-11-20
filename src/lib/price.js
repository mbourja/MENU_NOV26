// Prijs per gewicht. De invoer mag "8,50" of "8.50" zijn; is het geen getal
// (bv. "MARKT"), dan blijft de cel leeg in plaats van onzin te tonen.
export function priceFor(price, grams) {
  const base = parseFloat(String(price || '').replace(',', '.'))
  if (!Number.isFinite(base) || !(grams > 0)) return ''
  return (base * grams).toFixed(2)
}
