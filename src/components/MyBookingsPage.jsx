import { useState } from 'react'
import { findBarber, findService } from '../data/shop'
import { formatDay, formatPrice, formatTime, toDate } from '../lib/dates'
import { useNow } from '../lib/useNow'

const startOf = (b) => toDate(b.date, b.start)

export default function MyBookingsPage({ bookings, onCancel }) {
  const [message, setMessage] = useState('')
  const now = useNow()
  const sorted = bookings.toSorted((a, b) => startOf(a) - startOf(b))
  const upcoming = sorted.filter((b) => startOf(b) > now)
  const past = sorted.filter((b) => startOf(b) <= now).reverse()

  function handleCancel(booking) {
    onCancel(booking.id)
    setMessage(
      `התור ל${formatDay(booking.date)} בשעה ${formatTime(booking.start)} בוטל.`,
    )
  }

  return (
    <div className="narrow-page">
      <h1>התורים שלי</h1>
      <div role="status">{message && <p className="notice">{message}</p>}</div>

      {upcoming.length > 0 ? (
        <ul className="booking-list">
          {upcoming.map((b) => (
            <BookingRow key={b.id} booking={b} onCancel={() => handleCancel(b)} />
          ))}
        </ul>
      ) : (
        <div className="empty">
          <p>אין לכם תורים קרובים.</p>
          <a className="button" href="#book">
            קביעת תור
          </a>
        </div>
      )}

      {past.length > 0 && (
        <>
          <h2>תורים קודמים</h2>
          <ul className="booking-list past">
            {past.map((b) => (
              <BookingRow key={b.id} booking={b} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function BookingRow({ booking, onCancel }) {
  const [confirming, setConfirming] = useState(false)

  return (
    <li>
      <strong className="row-time">{formatTime(booking.start)}</strong>
      <div className="row-text">
        <p className="row-day">{formatDay(booking.date)}</p>
        <p>
          {findService(booking.serviceId)?.name} אצל{' '}
          {findBarber(booking.barberId)?.name}, {formatPrice(booking.price)}
        </p>
      </div>
      {onCancel &&
        (confirming ? (
          <div className="row-actions">
            <button type="button" className="button danger" onClick={onCancel}>
              כן, לבטל
            </button>
            <button
              type="button"
              className="button secondary"
              autoFocus
              onClick={() => setConfirming(false)}
            >
              להשאיר
            </button>
          </div>
        ) : (
          <div className="row-actions">
            <button
              type="button"
              className="button secondary"
              onClick={() => setConfirming(true)}
            >
              ביטול התור
            </button>
          </div>
        ))}
    </li>
  )
}
