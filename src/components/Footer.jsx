import { event } from '../data/event'

const Footer = () => {
  return (
    <footer className="mt-6 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
      <div className="max-w-lg mx-auto px-4 py-6 text-center space-y-2">
        <p className="font-script text-2xl text-[var(--color-gold)] leading-none">
          {event.first} and {event.second}
        </p>
        <p className="text-secondary text-xs tracking-[0.14em] uppercase">
          {event.dateLine} · {event.reception.name}
        </p>
      </div>
    </footer>
  )
}

export default Footer
