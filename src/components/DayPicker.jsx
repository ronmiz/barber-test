import { HOURS } from '../data/shop'
import { formatDay, toDate } from '../lib/dates'

const monthFormat = new Intl.DateTimeFormat('he-IL', { month: 'short' })
const WEEKDAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳']

function unavailableLabel(weekday, barber) {
  if (!HOURS[weekday]) return 'סגור'
  if (barber?.daysOff.includes(weekday)) return 'חופש'
  return 'מלא'
}

export default function DayPicker({ days, barber, selected, onSelect }) {
  return (
    <fieldset>
      <legend>באיזה יום?</legend>
      <div className="day-grid">
        {days.map(({ dateKey, slots }) => {
          const date = toDate(dateKey)
          const weekday = date.getDay()
          const status =
            slots.length === 0 ? unavailableLabel(weekday, barber) : null
          return (
            <label key={dateKey} className="option day">
              <input
                type="radio"
                name="day"
                aria-label={
                  status ? `${formatDay(dateKey)}, ${status}` : formatDay(dateKey)
                }
                checked={dateKey === selected}
                disabled={status !== null}
                onChange={() => onSelect(dateKey)}
              />
              <span>{WEEKDAYS[weekday]}</span>
              <strong>{date.getDate()}</strong>
              <small>{status ?? monthFormat.format(date)}</small>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
