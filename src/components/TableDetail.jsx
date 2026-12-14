import { useLayoutEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { guests, getTableArea, tableCounts } from '../data/guests'
import FloorPlan from './FloorPlan'
import Footer from './Footer'
import Header from './Header'

const TableDetail = () => {
  const { tableName } = useParams()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [tableName])

  const navigate = useNavigate()
  const decodedTableName = tableName || ''
  const tableGuests = guests.filter(g => g.table === decodedTableName)
  const count = tableCounts[decodedTableName]
  const area = getTableArea(decodedTableName)
  const [kind, num] = decodedTableName.split(' ')

  if (!Number.isInteger(count)) {
    return (
      <div className="reception min-h-screen flex flex-col">
        <Header />
        <div className="max-w-md mx-auto w-full px-4 py-8">
          <button onClick={() => navigate('/')} className="mb-6 text-secondary">Back</button>
          <div className="paper-card rounded-2xl p-6 text-center">
            <p className="text-secondary">That table is not on the seating plan.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="reception min-h-screen flex flex-col">
      <Header />
      <div className="table-details max-w-md mx-auto w-full px-4 py-6 space-y-5 pb-10">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-secondary hover:text-primary"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to search
        </button>

        <div className="paper-card rounded-2xl p-6 text-center">
          <p className="text-secondary text-[10px] uppercase tracking-[0.22em]">{kind}</p>
          <h2 className="font-serif text-7xl text-primary leading-none mt-1">{num}</h2>
          <p className="text-secondary text-sm mt-2">{area}</p>
          <p className="text-primary text-sm mt-3">
            {count} {count === 1 ? 'guest' : 'guests'} assigned
          </p>
        </div>

        <div className="paper-card rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--color-border-light)' }}>
            <h3 className="font-serif text-2xl text-primary">Seated here</h3>
          </div>
          <div className="p-4 space-y-1 max-h-96 overflow-y-auto">
            {count === 0 && <p className="text-secondary text-sm">No guests assigned yet.</p>}
            {tableGuests.map((guest, index) => (
              <div
                key={guest.id}
                className="flex items-center gap-3 py-2 border-b last:border-0"
                style={{ borderColor: 'var(--color-border-light)' }}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0"
                  style={{ background: 'var(--color-accent-muted)', color: 'var(--color-primary)' }}
                >
                  {index + 1}
                </span>
                <p className="text-sm text-primary">{guest.name}</p>
              </div>
            ))}
          </div>
        </div>

        <FloorPlan highlight={decodedTableName} />
      </div>
      <Footer />
    </div>
  )
}

export default TableDetail
