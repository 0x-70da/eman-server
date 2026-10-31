const priceFormatter = new Intl.NumberFormat("ar-EG", {
  style: "currency",
  currency: "EGP",
})

export function formatPrice(price: string | number) {
  return priceFormatter.format(Number(price))
}

export function formatPriceMinorUnits(price: number) {
  return priceFormatter.format(price / 100)
}
