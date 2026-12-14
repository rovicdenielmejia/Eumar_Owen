import { useEffect, useState } from 'react'

const Lightbox = ({ isOpen, onClose, src, alt = 'Floor plan' }) => {
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [lastTouch, setLastTouch] = useState({ x: 0, y: 0 })
  const [startScale, setStartScale] = useState(1)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setScale(1)
      setPosition({ x: 0, y: 0 })
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  const handleWheel = (e) => {
    const delta = e.deltaY > 0 ? -0.1 : 0.1
    setScale(prev => Math.min(Math.max(prev + delta, 1), 4))
    if (scale + delta <= 1) setPosition({ x: 0, y: 0 })
  }

  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true)
      setStartPos({ x: e.clientX - position.x, y: e.clientY - position.y })
    }
  }

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setPosition({ x: e.clientX - startPos.x, y: e.clientY - startPos.y })
    }
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      setIsDragging(true)
      const touchDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      )
      setStartScale(scale)
      setLastTouch({ x: touchDistance, y: 0 })
    } else if (e.touches.length === 1 && scale > 1) {
      setIsDragging(true)
      setStartPos({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y
      })
    }
  }

  const handleTouchMove = (e) => {
    if (e.touches.length === 2) {
      const touchDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      )
      const scaleChange = touchDistance / lastTouch.x
      const newScale = Math.min(Math.max(startScale * scaleChange, 1), 4)
      setScale(newScale)
      if (newScale <= 1) setPosition({ x: 0, y: 0 })
    } else if (e.touches.length === 1 && isDragging && scale > 1) {
      setPosition({
        x: e.touches[0].clientX - startPos.x,
        y: e.touches[0].clientY - startPos.y
      })
    }
  }

  if (!isOpen) return null

  return (
    <div
      data-dragging={isDragging}
      className="plan-viewer fixed inset-0 z-50 touch-none overflow-hidden flex items-center justify-center"
      style={{ background: 'rgba(28, 32, 24, 0.94)' }}
      onClick={onClose}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setIsDragging(false)}
    >
      <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
        <button
          onClick={(e) => { e.stopPropagation(); onClose() }}
          className="w-11 h-11 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(62,69,54,0.94)', color: '#FBF8F2' }}
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); setScale(prev => Math.min(prev + 0.5, 4)) }}
            className="w-11 h-11 rounded-full"
            style={{ background: 'rgba(62,69,54,0.94)', color: '#FBF8F2' }}
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setScale(prev => Math.max(prev - 0.5, 1))
              if (scale <= 1.5) setPosition({ x: 0, y: 0 })
            }}
            className="w-11 h-11 rounded-full"
            style={{ background: 'rgba(62,69,54,0.94)', color: '#FBF8F2' }}
            aria-label="Zoom out"
          >
            −
          </button>
        </div>
      </div>

      {scale === 1 && (
        <p className="absolute bottom-4 left-0 right-0 text-center text-sm" style={{ color: 'rgba(251,248,242,0.7)' }}>
          Scroll or pinch to zoom
        </p>
      )}

      <div
        className="absolute inset-x-3 top-[72px] bottom-14 flex items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
      >
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-full object-contain select-none"
          style={{ transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)` }}
          draggable={false}
        />
      </div>
    </div>
  )
}

export default Lightbox
