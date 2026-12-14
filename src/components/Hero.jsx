import { event } from '../data/event'

const Hero = () => {
  return (
    <section className="pt-10 pb-2 px-1 animate-fade-in text-center">
      <p className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-secondary">
        Seat Finder
      </p>

      <div className="mt-5 space-y-1">
        <h1 className="font-cinzel text-[40px] leading-none tracking-[0.16em] text-primary">
          {event.first.toUpperCase()}
        </h1>
        <p className="font-script text-[42px] leading-none text-[var(--color-gold)]">and</p>
        <h1 className="font-cinzel text-[40px] leading-none tracking-[0.16em] text-primary">
          {event.second.toUpperCase()}
        </h1>
      </div>

      <div className="invite-rule my-5">
        <span className="font-script text-2xl leading-none">•</span>
      </div>

      <p className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-secondary leading-relaxed">
        Find your table for the reception
      </p>

      <div className="mt-4 space-y-1">
        <p className="font-cinzel text-[12px] tracking-[0.14em] text-primary">
          {event.dateLine}
        </p>
        <p className="text-secondary text-sm tracking-wide">{event.reception.name} · {event.reception.place}</p>
      </div>
    </section>
  )
}

export default Hero
