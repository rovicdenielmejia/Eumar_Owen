import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const onHome = useLocation().pathname === '/'
  const href = (id) => (onHome ? `#${id}` : `/#${id}`)

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md border-b"
      style={{ background: 'var(--color-header)', borderColor: 'var(--color-border-light)' }}
    >
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-cinzel text-sm tracking-[0.2em] text-primary">E</span>
          <span className="font-script text-xl leading-none text-[var(--color-gold)]">and</span>
          <span className="font-cinzel text-sm tracking-[0.2em] text-primary">R</span>
        </Link>
        <nav className="flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-secondary">
          <a href={href('seats')} className="hover:text-primary">Find seat</a>
          <a href={href('floor')} className="hover:text-primary">Floor plan</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
