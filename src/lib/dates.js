// Days are 'YYYY-MM-DD' keys in local time; times are minutes from midnight.

const pad = (n) => String(n).padStart(2, '0')

export const toDateKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function toDate(dateKey, minutes = 0) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d, 0, minutes)
}

export function upcomingDays(now, count) {
  return Array.from({ length: count }, (_, i) =>
    toDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)),
  )
}

export const formatTime = (minutes) =>
  `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`

const dayFormat = new Intl.DateTimeFormat('he-IL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
export const formatDay = (dateKey) => dayFormat.format(toDate(dateKey))

export function formatRelativeDay(dateKey, now) {
  const [today, tomorrow] = upcomingDays(now, 2)
  if (dateKey === today) return 'היום'
  if (dateKey === tomorrow) return 'מחר'
  return formatDay(dateKey)
}

const priceFormat = new Intl.NumberFormat('he-IL', {
  style: 'currency',
  currency: 'ILS',
  maximumFractionDigits: 0,
})
export const formatPrice = (price) => priceFormat.format(price)
