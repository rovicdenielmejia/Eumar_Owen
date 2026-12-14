import { QRCodeSVG } from 'qrcode.react'
import { event } from '../data/event'

const PrintQR = () => {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''

  return (
    <div className="invite-floral-canvas min-h-screen flex flex-col items-center justify-center p-2 sm:p-8">
      <div className="relative z-10 text-center space-y-5 w-full max-w-md paper-card rounded-3xl p-4 sm:p-10">
        <p className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-secondary">
          Together with their families & friends
        </p>
        <div>
          <h1 className="font-cinzel text-[min(10vw,36px)] tracking-[0.16em] text-primary">{event.first.toUpperCase()}</h1>
          <p className="font-script text-4xl text-[var(--color-gold)] leading-none">and</p>
          <h1 className="font-cinzel text-[min(10vw,36px)] tracking-[0.16em] text-primary">{event.second.toUpperCase()}</h1>
        </div>
        <p className="font-serif text-3xl tracking-[0.14em] text-primary">SCAN ME</p>
        <p className="text-secondary text-sm">Find your table at the reception</p>
        <div className="max-w-full p-4 rounded-2xl inline-block" style={{ background: '#fff', border: '1px solid var(--color-border)' }}>
          <QRCodeSVG value={baseUrl} className="max-w-full h-auto" size={240} level="H" includeMargin fgColor="#3F4A36" bgColor="#FFFFFF" />
        </div>
        <div className="space-y-1 text-sm text-secondary">
          <p>1. Open your camera and scan</p>
          <p>2. Search your name</p>
          <p>3. See your table on the floor plan</p>
        </div>
        <p className="text-xs text-secondary">{event.dateLine}</p>
      </div>
    </div>
  )
}

export default PrintQR
