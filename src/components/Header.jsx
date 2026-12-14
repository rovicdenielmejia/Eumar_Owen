export default function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-sm border-b border-border bg-[#fffaf0]/95">
      <div className="flex flex-wrap justify-center items-center gap-x-3 px-3 py-4 text-sm md:text-base tracking-[0.08em] uppercase font-medium">
        Seat Finder <span className="text-[#a08a52]">|</span>
        <a href="https://venuelle.vercel.app" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Powered by Venuelle</a>
      </div>
    </header>
  )
}
