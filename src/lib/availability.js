import { ANY_BARBER, BARBERS, HOURS } from '../data/shop'
import { toDate, toDateKey } from './dates'

const STEP = 30

// Stand-in for the shop's real calendar: marks about a third of the half-hour
// blocks as taken, always the same ones for a given barber and day.
function isTakenInMockCalendar(barberId, dateKey, block) {
  let hash = 2166136261
  for (const char of `${barberId}|${dateKey}|${block}`) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  }
  return ((hash >>> 8) % 100) < 35
}

function isFree(barberId, dateKey, start, end, bookings) {
  for (let block = start; block < end; block += STEP) {
    if (isTakenInMockCalendar(barberId, dateKey, block)) return false
  }
  return !bookings.some(
    (b) =>
      b.barberId === barberId &&
      b.date === dateKey &&
      b.start < end &&
      start < b.start + b.duration,
  )
}

/** Free start times on a day, each with the barber who would take it. */
export function getSlots({ dateKey, duration, barberId, bookings, now }) {
  const weekday = toDate(dateKey).getDay()
  const hours = HOURS[weekday]
  if (!hours) return []

  const barbers = BARBERS.filter(
    (b) =>
      (barberId === ANY_BARBER || b.id === barberId) &&
      !b.daysOff.includes(weekday),
  )
  const earliest =
    dateKey === toDateKey(now) ? now.getHours() * 60 + now.getMinutes() + 1 : 0

  const slots = []
  for (let start = hours.open; start + duration <= hours.close; start += STEP) {
    if (start < earliest) continue
    const barber = barbers.find((b) =>
      isFree(b.id, dateKey, start, start + duration, bookings),
    )
    if (barber) slots.push({ start, barberId: barber.id })
  }
  return slots
}
