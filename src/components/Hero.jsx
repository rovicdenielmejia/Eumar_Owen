import { event } from '../data/event'

export default function Hero() {
  return (
    <section className="invitation motion-safe:animate-fade-in">
      <p>Together with<br />their families &amp; friends</p>
      <h1>
        {event.first}
        <span className="conjunction">
          <svg viewBox="0 0 200 46" aria-hidden="true">
            <path d="M1 32 C13 18 47 41 78 28 M121 30 C143 42 183 20 199 30" />
          </svg>
          and
        </span>
        {event.second}
      </h1>
      <div className="event-details">
        <div className="sm:col-span-2">
          <h2>Date</h2>
          <p className="wedding-date">{event.dateLine.split('?').map(part => <span key={part}>{part.trim()}</span>)}</p>
        </div>
        {['ceremony', 'reception'].map(key => (
          <div key={key}>
            <h2>{key}</h2>
            <strong>{event[key].name}</strong>
            <p>{event[key].place}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
