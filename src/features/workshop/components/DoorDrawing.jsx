export default function DoorDrawing({ width = 1800, height = 2200, variant = 0 }) {
  return <svg className="door-drawing" viewBox="0 0 240 230" role="img" aria-label={`Bản vẽ minh họa cửa ${width} × ${height} mm`}>
    <defs><linearGradient id={`glass-${variant}`} x2="1" y2="1"><stop stopColor="#eef6ff" /><stop offset="1" stopColor="#d8e9f9" /></linearGradient></defs>
    <path d="M47 32H193V201H47Z" fill={`url(#glass-${variant})`} stroke="#71839a" strokeWidth="5" />
    <path d="M120 35V198M51 95H190" stroke="#71839a" strokeWidth="4" />
    <path d="M56 105L110 185M184 105L130 185" stroke="#9aafc5" strokeDasharray="4 4" fill="none" />
    <path d="M109 127V145M131 127V145" stroke="#50657c" strokeWidth="3" strokeLinecap="round" />
    <path d="M47 18H193M47 13V23M193 13V23M213 32V201M208 32H218M208 201H218" stroke="#a1adba" fill="none" />
    <text x="120" y="13" textAnchor="middle" fill="#65758a" fontSize="10">{width} mm</text>
    <text x="228" y="120" textAnchor="middle" transform="rotate(90 228 120)" fill="#65758a" fontSize="10">{height} mm</text>
    <path d="M34 209H206" stroke="#dbe3eb" strokeWidth="2" />
  </svg>
}
