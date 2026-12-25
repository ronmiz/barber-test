import { formatDay, formatTime } from '../lib/dates'

const PARTS = [
  { name: 'בוקר', from: 0, to: 12 * 60 },
  { name: 'צהריים', from: 12 * 60, to: 16 * 60 },
  { name: 'אחר הצהריים', from: 16 * 60, to: 24 * 60 },
]

export default function TimePicker({ day, selected, error, notice, onSelect }) {
  if (!day) {
    return (
      <p className="notice">
        אין תורים פנויים בשבועיים הקרובים. נסו לבחור ספר אחר.
      </p>
    )
  }

  return (
    <fieldset aria-describedby={error ? 'time-error' : undefined}>
      <legend>באיזו שעה?</legend>
      <p className="time-day">{formatDay(day.dateKey)}</p>
      <div role="status">{notice && <p className="notice">{notice}</p>}</div>
      {error && (
        <p className="error" id="time-error">
          {error}
        </p>
      )}
      {PARTS.map((part) => {
        const slots = day.slots.filter(
          (s) => s.start >= part.from && s.start < part.to,
        )
        if (slots.length === 0) return null
        return (
          <div className="time-part" key={part.name}>
            <h2>{part.name}</h2>
            <div className="time-grid">
              {slots.map(({ start }) => (
                <label key={start} className="option time">
                  <input
                    type="radio"
                    name="time"
                    checked={start === selected}
                    onChange={() => onSelect(start)}
                  />
                  {formatTime(start)}
                </label>
              ))}
            </div>
          </div>
        )
      })}
    </fieldset>
  )
}
