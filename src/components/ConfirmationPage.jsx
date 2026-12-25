import { findBarber, findService } from '../data/shop'
import { calendarFileUrl } from '../lib/calendarFile'
import { formatDay, formatPrice, formatTime } from '../lib/dates'

export default function ConfirmationPage({ booking }) {
  return (
    <div className="narrow-page confirmation">
      <h1>התור נקבע, {booking.name}</h1>
      <p className="confirmation-when">
        <span>{formatDay(booking.date)}</span>
        <strong>{formatTime(booking.start)}</strong>
      </p>
      <p>
        {findService(booking.serviceId)?.name} אצל{' '}
        {findBarber(booking.barberId)?.name}, {booking.duration} דק׳,{' '}
        {formatPrice(booking.price)}
      </p>
      <div className="actions">
        <a className="button" href={calendarFileUrl(booking)} download="barber.ics">
          הוספה ליומן
        </a>
        <a className="button secondary" href="#my">
          לתורים שלי
        </a>
      </div>
    </div>
  )
}
