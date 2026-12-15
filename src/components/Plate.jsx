// Built-in illustrations so the template looks good before you add photos.
const palettes = [
  ["#e8a317", "#c8372d", "#b8c9a3"],
  ["#b8c9a3", "#e8a317", "#f6f2f7"],
  ["#c8372d", "#f6f2f7", "#e8a317"],
  ["#f6f2f7", "#c8372d", "#b8c9a3"],
]
export default function Plate({ variant = 0, className = "" }) {
  const [a, b, c] = palettes[variant % palettes.length]
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of a plated dish">
      <circle cx="100" cy="100" r="96" fill="#f6f2f7" />
      <circle cx="100" cy="100" r="96" fill="none" stroke="#2a1533" strokeOpacity=".15" strokeWidth="2" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="#2a1533" strokeOpacity=".1" strokeWidth="2" />
      <ellipse cx="88" cy="96" rx="38" ry="30" fill={a} />
      <ellipse cx="122" cy="112" rx="26" ry="20" fill={b} />
      <circle cx="104" cy="74" r="12" fill={c} />
      <circle cx="132" cy="84" r="7" fill={c} />
      <circle cx="74" cy="128" r="8" fill={c} />
      <circle cx="96" cy="100" r="3" fill="#2a1533" fillOpacity=".25" />
    </svg>
  )
}
