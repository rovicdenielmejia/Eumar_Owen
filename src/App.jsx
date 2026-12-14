import { useState, useMemo, useEffect, useRef } from 'react'
import { Routes, Route, useSearchParams, useParams, useNavigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import FloorPlan from './components/FloorPlan'
import TableDetail from './components/TableDetail'
import PrintQR from './components/PrintQR'
import { searchGuests, getTableArea } from './data/guests'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import './reception.css'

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
    if ((searchParams.get('q') || '') !== searchQuery) {
      setSearchParams(searchQuery ? { q: searchQuery } : {}, { replace: true })
    }
  }, [searchQuery, searchParams, setSearchParams])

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
    requestAnimationFrame(() => searchRef.current?.querySelector("input")?.scrollIntoView({ behavior: 'auto', block: 'start' }))
  }

  useEffect(() => {
    searchRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [selectedIndex])

  return (
    <div className="reception min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-md mx-auto w-full px-4 space-y-5 pb-8">
        <Hero />
        <section ref={searchRef} className="space-y-4 scroll-mt-24">
          <div className="text-center space-y-1">
            <h2 className="font-serif text-3xl font-semibold">Find your seat instantly</h2>
            <p id="search-help" className="text-secondary text-sm">Search your name below to view your table assignment.</p>
          </div>
          <div className="paper-card rounded-2xl p-4">
            <label className="sr-only" htmlFor="guest-search">Guest name</label>
            <SearchBar
              value={searchQuery}
              onChange={value => { setSearchQuery(value); setSelectedIndex(-1) }}
              onClear={() => { setSearchQuery(''); setSelectedIndex(-1) }}
              onFocus={scrollToSearch}
              onKeyDown={handleKeyDown}
            />
          </div>
          {searchQuery.trim() && (searchResults.length ? (
            <div className="search-feedback paper-card rounded-2xl overflow-hidden">
              <div className="guest-results overflow-y-auto overscroll-contain">
                {searchResults.map((guest, index) => (
                  <button key={guest.id} aria-current={index === selectedIndex}
                    onClick={() => handleSelectGuest(guest)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 border-b border-border hover:bg-[#f6f2e7] aria-[current=true]:bg-[#eee9d9]">
                    <span>
                      <span className="block font-medium">{guest.name}</span>
                      <span className="text-secondary text-xs">{guest.table} · {getTableArea(guest.table)}</span>
                    </span>
                    <span aria-hidden="true" className="text-secondary text-xl">›</span>
                  </button>
                ))}
              </div>
              <p role="status" className="py-2 text-center text-secondary text-xs bg-[#f6f2e7]">
                {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} found
              </p>
            </div>
          ) : (
            <p role="status" className="search-feedback paper-card rounded-2xl p-6 text-center text-secondary">
              No guest found. Check the spelling or ask the reception team.
            </p>
          ))}
        </section>
        {!searchQuery.trim() && <FloorPlan embedded />}
      </main>
      <Footer />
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
