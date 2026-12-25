/** Returns an Israeli mobile number as 05XXXXXXXX, or null if invalid. */
export function normalizePhone(input) {
  const digits = input.replace(/\D/g, '').replace(/^(00)?9720?/, '0')
  return /^05\d{8}$/.test(digits) ? digits : null
}
