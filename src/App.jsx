import { useEffect, useRef, useSyncExternalStore } from 'react'
import BookingPage from './components/BookingPage'
import ConfirmationPage from './components/ConfirmationPage'
import MyBookingsPage from './components/MyBookingsPage'
import { SHOP_NAME } from './data/shop'
import { toDate } from './lib/dates'
import { useBookings } from './lib/useBookings'
import { useNow } from './lib/useNow'

function subscribeToHash(callback) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

export default function App() {
  const route = useSyncExternalStore(subscribeToHash, () => window.location.hash)
  const { bookings, addBooking, cancelBooking } = useBookings()
  const mainRef = useRef(null)
  const previousRoute = useRef(route)

  useEffect(() => {
    if (previousRoute.current === route) return
    previousRoute.current = route
    window.scrollTo(0, 0)
    mainRef.current.focus({ preventScroll: true })
  }, [route])

  const confirmed = bookings.find((b) => route === `#done/${b.id}`)
  const isMine = route === '#my'
  const now = useNow()
  const upcomingCount = bookings.filter(
    (b) => toDate(b.date, b.start) > now,
  ).length

  function handleBook(booking) {
    addBooking(booking)
    window.location.hash = `#done/${booking.id}`
  }

  let page
  if (isMine) {
    page = <MyBookingsPage bookings={bookings} onCancel={cancelBooking} />
  } else if (confirmed) {
    page = <ConfirmationPage booking={confirmed} />
  } else {
    page = <BookingPage bookings={bookings} onBook={handleBook} />
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#book">
            <span className="pole" aria-hidden="true" />
            {SHOP_NAME}
          </a>
          <nav aria-label="ניווט ראשי">
            <a href="#book" aria-current={!isMine && !confirmed ? 'page' : undefined}>
              קביעת תור
            </a>
            <a href="#my" aria-current={isMine ? 'page' : undefined}>
              התורים שלי{upcomingCount > 0 && ` (${upcomingCount})`}
            </a>
          </nav>
        </div>
      </header>
      <main ref={mainRef} tabIndex={-1}>
        {page}
      </main>
    </>
  )
}
