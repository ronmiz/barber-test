import { useEffect, useState } from 'react'

const KEY = 'barber-bookings'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

/** Bookings kept in this browser. Swap this hook for API calls later. */
export function useBookings() {
  const [bookings, setBookings] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(bookings))
    } catch {
      // Storage is blocked or full; bookings last until the page closes.
    }
  }, [bookings])

  return {
    bookings,
    addBooking: (booking) => setBookings((all) => [...all, booking]),
    cancelBooking: (id) => setBookings((all) => all.filter((b) => b.id !== id)),
  }
}
