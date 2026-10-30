const priceFormatter = new Intl.NumberFormat("ar-EG", {
  style: "currency",
  currency: "EGP",
})

export function formatPrice(price: string) {
  return priceFormatter.format(Number(price))
}
