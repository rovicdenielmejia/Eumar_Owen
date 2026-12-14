import { useState, useMemo, useEffect, useRef } from 'react'
import { Routes, Route, useSearchParams, useParams, useNavigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import FloorPlan from './components/FloorPlan'
import TableDetail from './components/TableDetail'
import PrintQR from './components/PrintQR'
import { searchGuests, getTableArea } from './data/guests'
import { event } from './data/event'

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const params = useParams()
  const navigate = useNavigate()
  const inviteId = params['*'] || params.inviteId || ''
  const initialQuery = searchParams.get('q') || ''

  const [searchQuery, setSearchQuery] = useState(initialQuery || inviteId)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const searchRef = useRef(null)

  useEffect(() => {
    if (inviteId) setSearchQuery(inviteId)
  }, [inviteId])

  useEffect(() => {
    if (searchQuery) setSearchParams({ q: searchQuery })
    else setSearchParams({})
  }, [searchQuery, setSearchParams])

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    return searchGuests(searchQuery)
  }, [searchQuery])

  const handleSelectGuest = (guest) => {
    navigate(`/table/${encodeURIComponent(guest.table)}`)
  }

  const handleKeyDown = (e) => {
    if (searchResults.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((p) => (p < searchResults.length - 1 ? p + 1 : p))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((p) => (p > 0 ? p - 1 : p))
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      handleSelectGuest(searchResults[selectedIndex])
    }
  }

  const scrollToSearch = () => {
    requestAnimationFrame(() => searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <div className="min-h-screen" style={{ background: '#f6f4ef' }}>
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur" style={{ borderColor: '#e7e2d8' }}>
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7a7468]">Wedding Reception</p>
            <p className="font-serif text-lg leading-tight text-[#2f3a2a] truncate">{event.first} & {event.second}</p>
          </div>
          <a href="#floor-plan" className="text-xs uppercase tracking-[0.16em] text-[#5f6a56] hover:text-[#2f3a2a] shrink-0">Floor plan</a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-8 items-start">
          <section ref={searchRef} className="scroll-mt-24">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7a7468] mb-3">Seat Finder</p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#2f3a2a] leading-tight">
              Find your seat
            </h1>
            <p className="mt-3 text-[#666054] max-w-md">
              Type your name to see your table assignment for the reception.
            </p>

            <div className="mt-6 bg-white rounded-2xl border shadow-sm p-4 md:p-5" style={{ borderColor: '#e7e2d8' }}>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#7a7468] mb-2" htmlFor="guest-search">
                Guest name
              </label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8a8478] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  id="guest-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setSelectedIndex(-1) }}
                  onFocus={scrollToSearch}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your name..."
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full pl-12 pr-11 py-4 rounded-xl text-[#2f3a2a] bg-[#fbfaf7] border outline-none focus:ring-2 focus:ring-[#cfd8c6]"
                  style={{ borderColor: '#ddd7cb' }}
                />
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedIndex(-1) }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full text-[#6f695d] hover:bg-[#f0ece3]"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="mt-4">
                {!searchQuery.trim() ? (
                  <p className="text-sm text-[#7a7468] py-2">Start typing to find your name.</p>
                ) : searchResults.length > 0 ? (
                  <div className="border rounded-xl overflow-hidden" style={{ borderColor: '#e7e2d8' }}>
                    <div className="max-h-[340px] overflow-y-auto bg-white">
                      {searchResults.map((guest, index) => (
                        <button
                          key={guest.id}
                          onClick={() => handleSelectGuest(guest)}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 border-b last:border-b-0 hover:bg-[#f8f7f2]"
                          style={{
                            borderColor: '#efeae0',
                            background: index === selectedIndex ? '#f3f6ef' : undefined,
                          }}
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#2f3a2a] truncate">{guest.name}</p>
                            <p className="text-xs text-[#7a7468] truncate">{guest.table} · {getTableArea(guest.table)}</p>
                          </div>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6d7a62] shrink-0">View table</span>
                        </button>
                      ))}
                    </div>
                    <div className="px-4 py-2 bg-[#fbfaf7] border-t text-xs text-[#7a7468] text-center" style={{ borderColor: '#efeae0' }}>
                      {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
                    </div>
                  </div>
                ) : (
                  <div className="border rounded-xl px-4 py-5 text-sm text-[#6f695d] bg-[#fbfaf7]" style={{ borderColor: '#e7e2d8' }}>
                    No guest found. Check the spelling or ask the reception team.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border bg-white px-4 py-3" style={{ borderColor: '#e7e2d8' }}>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#7a7468]">Date</p>
                <p className="mt-1 text-[#2f3a2a]">{event.dateLine}</p>
              </div>
              <div className="rounded-xl border bg-white px-4 py-3" style={{ borderColor: '#e7e2d8' }}>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#7a7468]">Venue</p>
                <p className="mt-1 text-[#2f3a2a]">{event.reception.name}</p>
              </div>
            </div>
          </section>

          <section id="floor-plan" className="scroll-mt-24">
            <div className="bg-white rounded-2xl border shadow-sm p-4 md:p-5" style={{ borderColor: '#e7e2d8' }}>
              <div className="mb-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#7a7468]">Reception</p>
                <h2 className="font-serif text-3xl text-[#2f3a2a] mt-1">Floor plan</h2>
                <p className="text-sm text-[#6f695d] mt-1">Tap the image to zoom.</p>
              </div>
              <FloorPlan embedded />
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t py-6" style={{ borderColor: '#e7e2d8' }}>
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7a7468]">
          <p>{event.first} & {event.second} · {event.reception.place}</p>
          <p>Seat finder</p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/seat-finder" element={<HomePage />} />
        <Route path="/seat-finder/*" element={<HomePage />} />
        <Route path="/table/:tableName" element={<TableDetail />} />
        <Route path="/print-qr" element={<PrintQR />} />
      </Routes>
      <Analytics />
    </>
  )
}

export default App
