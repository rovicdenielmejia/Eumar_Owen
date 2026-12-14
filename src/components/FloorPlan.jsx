import { useState } from 'react'
import { floorPlanImage } from '../constants/assets'
import Lightbox from './Lightbox'

const FloorPlan = ({ highlight, embedded = false }) => {
  const [open, setOpen] = useState(false)

  const image = (
    <button
      type="button"
      className={embedded ? 'w-full text-left cursor-zoom-in' : 'paper-card rounded-2xl p-3 w-full text-left cursor-zoom-in'}
      onClick={() => setOpen(true)}
    >
      <img
        src={floorPlanImage}
        alt="Reception floor plan"
        className="w-full h-auto rounded-lg bg-white border"
        style={{ borderColor: '#ece7dc' }}
      />
      <p className="text-[#7a7468] text-xs text-center mt-3">
        {highlight ? `${highlight} is your table. ` : ''}Tap to zoom.
      </p>
    </button>
  )

  return (
    <>
      {embedded ? (
        image
      ) : (
        <section id="floor" className="space-y-3 scroll-mt-20">
          <div className="text-center">
            <p className="font-cinzel text-[10px] uppercase tracking-[0.22em] text-secondary">Reception</p>
            <h2 className="font-serif text-3xl text-primary">Floor plan</h2>
          </div>
          {image}
        </section>
      )}
      <Lightbox isOpen={open} onClose={() => setOpen(false)} src={floorPlanImage} alt="Reception floor plan" />
    </>
  )
}

export default FloorPlan
