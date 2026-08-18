type FlowerProps = {
  className?: string;
  color?: string;
};

/**
 * Hand-drawn jasmine flower (melati) — the signature motif of the site.
 * Five slightly imperfect petals around a center dot, drawn as an outline
 * so it reads like a crayon drawing.
 */
export default function Flower({ className = "", color = "#4E7D5C" }: FlowerProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`} stroke={color} strokeWidth="4" strokeLinejoin="round">
          <path
            d="M50 18 C57 12 66 14 68 21 C70 28 65 36 57 38 C50 40 44 37 41 31 C38 24 43 17 50 18 Z"
            fill="none"
          />
        </g>
      ))}
      <circle cx="50" cy="50" r="6" fill={color} />
    </svg>
  );
}
