import { event } from '../data/event'

const Attire = () => {
  return (
    <section id="attire" className="paper-card rounded-2xl p-6 text-center scroll-mt-20">
      <p className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-secondary">Guests</p>
      <h2 className="font-serif text-4xl text-primary mt-1">{event.attire}</h2>
      <p className="text-secondary text-sm mt-3 max-w-xs mx-auto">
        We would love to see you in these colors.
      </p>
      <div className="mt-5 flex justify-center gap-3">
        {event.palette.map((color) => (
          <div key={color.name} className="flex flex-col items-center gap-2 w-[72px]">
            <div
              className="w-16 h-16 rounded-full flex items-end justify-center pb-2 shadow-soft"
              style={{ background: color.hex, color: color.ink }}
            >
              <span className="text-[9px] leading-tight font-medium px-1">{color.name}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-secondary text-sm italic font-serif text-lg mt-5 leading-snug">
        Kindly wear from this palette: butter yellow, sage green, khaki, and beige.
      </p>
    </section>
  )
}

export default Attire
