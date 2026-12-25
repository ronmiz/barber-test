import { SHOP_NAME, findBarber, findService } from '../data/shop'
import { toDate } from './dates'

const stamp = (date) =>
  date.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')

export function calendarFileUrl(booking) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//barber-test//HE',
    'BEGIN:VEVENT',
    `UID:${booking.id}`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(toDate(booking.date, booking.start))}`,
    `DTEND:${stamp(toDate(booking.date, booking.start + booking.duration))}`,
    `SUMMARY:${findService(booking.serviceId)?.name} אצל ${findBarber(booking.barberId)?.name}`,
    `LOCATION:${SHOP_NAME}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}
