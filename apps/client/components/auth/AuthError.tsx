export function getAuthErrorMessage(error: unknown) {
  const message =
    error && typeof error === "object" && "message" in error
      ? String(error.message)
      : ""

  if (/invalid|credential|password|unauthorized/i.test(message)) {
    return "البريد الإلكتروني أو كلمة المرور غير صحيحة."
  }
  if (/exist|already|unique/i.test(message)) {
    return "هذا البريد الإلكتروني مستخدم بالفعل."
  }
  if (/email/i.test(message)) {
    return "يرجى إدخال بريد إلكتروني صحيح."
  }
  return "حدث خطأ، حاول مرة أخرى."
}
