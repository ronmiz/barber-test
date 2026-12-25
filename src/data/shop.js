// Placeholder shop data. Replace with the real shop's details or an API.

export const SHOP_NAME = 'מספרת הפינה'

export const SERVICES = [
  { id: 'haircut', name: 'תספורת גבר', duration: 30, price: 80 },
  { id: 'haircut-beard', name: 'תספורת וזקן', duration: 45, price: 110 },
  { id: 'beard', name: 'עיצוב זקן', duration: 20, price: 50 },
  { id: 'kids', name: 'תספורת ילדים', note: 'עד גיל 12', duration: 30, price: 60 },
  { id: 'shave', name: 'גילוח בתער', note: 'כולל מגבת חמה', duration: 30, price: 70 },
]

// daysOff uses Date#getDay numbering: 0 = Sunday … 6 = Saturday.
export const BARBERS = [
  { id: 'avi', name: 'אבי', daysOff: [2] },
  { id: 'daniel', name: 'דניאל', daysOff: [0] },
  { id: 'yossi', name: 'יוסי', daysOff: [4] },
]

export const ANY_BARBER = 'any'

// Opening hours by weekday, in minutes from midnight. null = closed.
const WEEKDAY = { open: 9 * 60, close: 19 * 60 }
export const HOURS = [
  WEEKDAY,
  WEEKDAY,
  WEEKDAY,
  WEEKDAY,
  WEEKDAY,
  { open: 8 * 60, close: 14 * 60 },
  null,
]

export const BOOKING_DAYS = 14

export const findService = (id) => SERVICES.find((s) => s.id === id)
export const findBarber = (id) => BARBERS.find((b) => b.id === id)
