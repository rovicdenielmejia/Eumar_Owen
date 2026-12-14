function Blossom({ x, y, scale, angle }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      {[0, 90, 180, 270].map(rotation => (
        <g key={rotation} transform={`rotate(${rotation})`}>
          <path d="M0 0 C-6 -8 -26 -11 -26 -31 Q-25 -49 -16 -47 C-7 -46 -4 -58 6 -53 Q12 -49 18 -50 C33 -46 29 -23 18 -15 Q12 -10 0 0Z" />
          <path d="M0 0 Q-7 -20 -18 -31 M1 -2 Q9 -22 18 -25 M-23 -32 Q-21 -40 -13 -43 M5 -9 L7 -17" strokeWidth=".65" />
        </g>
      ))}
      <circle r="3" />
    </g>
  )
}

export default function Florals() {
  return ['top', 'bottom'].map(side => (
    <svg key={side} className={`bouquet bouquet-${side}`} viewBox="0 0 230 190" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M240 115Q174 89 134 42T24 -12 M222 87Q156 40 174 -8" />
      <Blossom x={63} y={-13} scale={0.87} angle={-29} />
      <Blossom x={143} y={43} scale={0.9} angle={24} />
      <Blossom x={209} y={-6} scale={0.94} angle={-17} />
      <Blossom x={218} y={106} scale={1.03} angle={15} />
    </svg>
  ))
}
