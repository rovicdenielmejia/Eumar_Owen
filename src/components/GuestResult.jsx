import { useNavigate } from 'react-router-dom'
import { getTableArea } from '../data/guests'

const splitTable = (tableName) => {
  const [kind, num] = tableName.split(' ')
  return { kind, num }
}

const GuestResult = ({ guest }) => {
  const navigate = useNavigate()
  const { kind, num } = splitTable(guest.table)
  const area = getTableArea(guest.table)

  return (
    <div className="paper-card rounded-2xl p-5 card-hover animate-fade-in-up">
      <div className="flex items-center justify-between gap-4">
        <div className="text-center min-w-[72px]">
          <p className="text-secondary text-[10px] uppercase tracking-[0.16em] mb-1">{kind}</p>
          <h3 className="font-serif text-5xl font-medium leading-none text-primary">{num}</h3>
          <p className="text-secondary text-[10px] leading-tight mt-1 max-w-[88px]">{area}</p>
        </div>

        <div className="w-px h-12" style={{ background: 'var(--color-border)' }}></div>

        <div className="flex-1 text-center">
          <p className="text-secondary text-[10px] uppercase tracking-[0.16em] mb-1">Guest</p>
          <h4 className="font-serif text-xl font-medium text-primary leading-tight">{guest.name}</h4>
        </div>
      </div>

      <button
        onClick={() => navigate(`/table/${encodeURIComponent(guest.table)}`)}
        className="w-full mt-4 py-3 px-4 text-sm rounded-xl flex items-center justify-center gap-2"
        style={{
          background: 'var(--color-primary)',
          color: '#FBF8F2',
        }}
      >
        View this table
      </button>
    </div>
  )
}

export default GuestResult
