import { event } from '../data/event'

const Details = () => {
  return (
    <section id="day" className="space-y-3 scroll-mt-20">
      <p className="text-center font-cinzel text-[10px] uppercase tracking-[0.22em] text-secondary">
        The celebration
      </p>
      <div className="grid gap-3">
        <article className="paper-card rounded-2xl p-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-secondary">Ceremony</p>
          <h2 className="font-serif text-2xl text-primary mt-1">{event.ceremony.name}</h2>
          <p className="text-secondary text-sm">{event.ceremony.place}</p>
          <p className="text-primary text-sm mt-3">{event.timeLine}</p>
        </article>
        <article className="paper-card rounded-2xl p-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-secondary">Reception to follow</p>
          <h2 className="font-serif text-2xl text-primary mt-1">{event.reception.name}</h2>
          <p className="text-secondary text-sm">{event.reception.place}</p>
          <p className="text-primary text-sm mt-3">Seating, dinner, and dancing</p>
        </article>
      </div>
    </section>
  )
}

export default Details
