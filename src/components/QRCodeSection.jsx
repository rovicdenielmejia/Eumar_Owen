import { QRCodeSVG } from 'qrcode.react'
import { event } from '../data/event'

const QRCodeSection = () => {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''

  const handleDownload = () => {
    const svg = document.getElementById('qr-code-svg')
    if (!svg) return
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.onload = () => {
      canvas.width = 400
      canvas.height = 400
      ctx.fillStyle = '#FBF8F2'
      ctx.fillRect(0, 0, 400, 400)
      ctx.drawImage(img, 25, 25, 350, 350)
      const link = document.createElement('a')
      link.download = 'eumar-and-rowen-seat-finder.png'
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
  }

  return (
    <section className="py-6 text-center space-y-4">
      <h2 className="font-serif text-3xl text-primary">Scan to find your seat</h2>
      <p className="text-secondary text-sm">{event.first} and {event.second}</p>
      <div className="paper-card rounded-2xl p-5 inline-block">
        <QRCodeSVG id="qr-code-svg" value={baseUrl} size={180} level="H" fgColor="#3F4A36" bgColor="#FBF8F2" />
      </div>
      <button
        onClick={handleDownload}
        className="px-6 py-3 rounded-xl text-sm"
        style={{ background: 'var(--color-primary)', color: '#FBF8F2' }}
      >
        Download QR
      </button>
    </section>
  )
}

export default QRCodeSection
