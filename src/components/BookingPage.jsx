import { useRef, useState } from 'react'
import {
  ANY_BARBER,
  BARBERS,
  BOOKING_DAYS,
  SERVICES,
  findBarber,
  findService,
} from '../data/shop'
import { getSlots } from '../lib/availability'
import {
  formatDay,
  formatPrice,
  formatRelativeDay,
  formatTime,
  upcomingDays,
} from '../lib/dates'
import { normalizePhone } from '../lib/phone'
import { useNow } from '../lib/useNow'
import DayPicker from './DayPicker'
import TimePicker from './TimePicker'

export default function BookingPage({ bookings, onBook }) {
  const lastBooking = bookings.at(-1)
  const [serviceId, setServiceId] = useState(SERVICES[0].id)
  const [barberId, setBarberId] = useState(ANY_BARBER)
  const [chosenDay, setChosenDay] = useState(null)
  const [chosenTime, setChosenTime] = useState(null) // { dateKey, start }
  const [name, setName] = useState(lastBooking?.name ?? '')
  const [phone, setPhone] = useState(lastBooking?.phone ?? '')
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  const now = useNow()
  const service = findService(serviceId)
  const dayKeys = upcomingDays(now, BOOKING_DAYS)
  const daysFor = (barber) =>
    dayKeys.map((dateKey) => ({
      dateKey,
      slots: getSlots({
        dateKey,
        duration: service.duration,
        barberId: barber,
        bookings,
        now,
      }),
    }))

  const days = daysFor(barberId)
  const firstOpenDay = days.find((d) => d.slots.length > 0)
  // Changing service or barber can empty the chosen day, so fall back.
  const day =
    days.find((d) => d.dateKey === chosenDay && d.slots.length > 0) ??
    firstOpenDay
  const slot =
    chosenTime?.dateKey === day?.dateKey
      ? day?.slots.find((s) => s.start === chosenTime?.start)
      : undefined
  const lostTime = chosenTime && !slot ? chosenTime : null

  function clearError(field) {
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const cleanPhone = normalizePhone(phone)
    const found = {
      time: slot ? undefined : 'בחרו שעה לתור',
      name: name.trim() ? undefined : 'כתבו שם, כדי שנדע למי שמור התור',
      phone: cleanPhone ? undefined : 'כתבו מספר נייד בן 10 ספרות, למשל 0501234567',
    }
    setErrors(found)

    const firstInvalid = ['time', 'name', 'phone'].find((f) => found[f])
    if (firstInvalid) {
      formRef.current.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    onBook({
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
      serviceId,
      barberId: slot.barberId,
      date: day.dateKey,
      start: slot.start,
      duration: service.duration,
      price: service.price,
      name: name.trim(),
      phone: cleanPhone,
    })
  }

  return (
    <form className="booking" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="booking-steps">
        <h1>קובעים תור</h1>

        <fieldset>
          <legend>מה עושים היום?</legend>
          <div className="service-list">
            {SERVICES.map((s) => (
              <label key={s.id} className="service">
                <input
                  type="radio"
                  name="service"
                  checked={s.id === serviceId}
                  onChange={() => setServiceId(s.id)}
                />
                <span className="service-name">
                  {s.name}
                  {s.note && <small>{s.note}</small>}
                </span>
                <span className="service-duration">{s.duration} דק׳</span>
                <span className="service-price">{formatPrice(s.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>אצל מי?</legend>
          <div className="barber-list">
            {[{ id: ANY_BARBER, name: 'מי שפנוי' }, ...BARBERS].map((b) => {
              const next = daysFor(b.id).find((d) => d.slots.length > 0)
              return (
                <label key={b.id} className="option barber">
                  <input
                    type="radio"
                    name="barber"
                    checked={b.id === barberId}
                    onChange={() => setBarberId(b.id)}
                  />
                  <span className="barber-name">{b.name}</span>
                  <small>
                    {next
                      ? `פנוי ${formatRelativeDay(next.dateKey, now)} ב-${formatTime(next.slots[0].start)}`
                      : 'אין תורים בשבועיים הקרובים'}
                  </small>
                </label>
              )
            })}
          </div>
        </fieldset>

        <DayPicker
          days={days}
          barber={findBarber(barberId)}
          selected={day?.dateKey}
          onSelect={(dateKey) => {
            setChosenDay(dateKey)
            setChosenTime(null)
          }}
        />

        <TimePicker
          day={day}
          selected={slot?.start}
          error={errors.time}
          notice={
            lostTime &&
            `${formatDay(lostTime.dateKey)} בשעה ${formatTime(lostTime.start)} לא פנוי לבחירה החדשה. בחרו שעה אחרת.`
          }
          onSelect={(start) => {
            setChosenDay(day.dateKey)
            setChosenTime({ dateKey: day.dateKey, start })
            clearError('time')
          }}
        />

        <fieldset>
          <legend>על שם מי?</legend>
          <div className="details">
            <Field
              label="שם מלא"
              name="name"
              autoComplete="name"
              value={name}
              error={errors.name}
              onChange={(value) => {
                setName(value)
                clearError('name')
              }}
            />
            <Field
              label="טלפון נייד"
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              value={phone}
              error={errors.phone}
              onChange={(value) => {
                setPhone(value)
                clearError('phone')
              }}
            />
          </div>
        </fieldset>
      </div>

      <aside className="summary" aria-label="סיכום התור">
        <div className="summary-text">
          <p className="summary-when">
            {slot ? (
              <>
                <span>{formatDay(day.dateKey)}</span>
                <strong>{formatTime(slot.start)}</strong>
              </>
            ) : (
              <span>עוד לא נבחרה שעה</span>
            )}
          </p>
          <p className="summary-what">
            {service.name}
            {slot && ` אצל ${findBarber(slot.barberId).name}`}
          </p>
          <p className="summary-price">
            {formatPrice(service.price)}
            <span> · {service.duration} דק׳</span>
          </p>
        </div>
        <button type="submit" className="button">
          קביעת התור
        </button>
      </aside>
    </form>
  )
}

function Field({ label, name, error, onChange, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        {...inputProps}
      />
      {error && (
        <p className="error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}
