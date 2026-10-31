export function getSafeCallbackUrl(value: string | null | undefined) {
  if (
    value &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !/^\/[^/]*:/.test(value)
  ) {
    return value
  }

  return "/"
}

export function buildLoginUrl(pathWithQuery: string) {
  return `/login?callbackUrl=${encodeURIComponent(
    getSafeCallbackUrl(pathWithQuery),
  )}`
}
