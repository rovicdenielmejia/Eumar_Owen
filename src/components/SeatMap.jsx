import { useNavigate } from 'react-router-dom'

const rounds = [
  ['Table 1', 'Table 3', null, 'Table 4', 'Table 2'],
  ['Table 5', { id: 'couple', span: 3 }, 'Table 6'],
  ['Table 7', 'VIP 2', 'dance', 'VIP 1', 'Table 8'],
  ['Table 11', 'Table 9', null, 'Table 12', null],
  ['Table 13', 'VIP 4', null, 'VIP 3', 'Table 10'],
]

const labelFor = (name) => {
  if (name.startsWith('VIP')) return name.replace('VIP ', 'V')
  return name.replace('Table ', '')
}

const SeatMap = ({ highlight }) => {
  const navigate = useNavigate()
  const open = (name) => navigate(`/table/${encodeURIComponent(name)}`)

  return (
    <div className={`seat-map ${highlight ? 'is-guided' : ''}`} aria-label="Reception seating guide">
      <div className="stage">Stage</div>
      {rounds.map((row, index) => (
        <div className="row" key={index}>
          {row.map((cell, cellIndex) => {
            if (!cell) return <span key={`${index}-${cellIndex}`} />
            if (typeof cell === 'object') {
              return (
                <div key={cell.id} className="seat-mark flex items-center justify-center" style={{ gridColumn: `span ${cell.span}` }}>
                  Couple
                </div>
              )
            }
            if (cell === 'dance') {
              return (
                <div key="dance" className="seat-mark flex items-center justify-center">
                  Dance
                </div>
              )
            }
            const vip = cell.startsWith('VIP')
            const active = highlight === cell
            return (
              <button
                key={cell}
                type="button"
                onClick={() => open(cell)}
                className={`${vip ? 'seat-vip' : 'seat-dot'} flex items-center justify-center ${active ? 'is-active' : ''}`}
                aria-label={cell}
                title={cell}
              >
                {labelFor(cell)}
              </button>
            )
          })}
        </div>
      ))}
      <div className="row">
        <div className="arch" style={{ gridColumn: 'span 2' }}>Buffet</div>
        <div className="arch">Arch</div>
        <div className="arch" style={{ gridColumn: 'span 2' }}>Buffet</div>
      </div>
      <div className="hold">Holding area · Photo wall · Cocktail tables</div>
    </div>
  )
}

export default SeatMap
