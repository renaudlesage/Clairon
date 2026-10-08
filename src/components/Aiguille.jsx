// Jauge de justesse : -50 à +50 cents.
export default function Aiguille({ cents, tol = 20 }) {
  const c = cents == null ? null : Math.max(-50, Math.min(50, cents));
  const angle = c == null ? 0 : (c / 50) * 60;
  const ok = c != null && Math.abs(c) <= tol;
  return (
    <svg viewBox="0 0 200 116" className="aiguille" aria-label="Justesse">
      <path d="M20 100 A80 80 0 0 1 180 100" className="arc" />
      {[-50, -25, 0, 25, 50].map((v) => {
        const a = ((v / 50) * 60 - 90) * (Math.PI / 180);
        return (
          <g key={v}>
            <line
              x1={100 + Math.cos(a) * 72}
              y1={100 + Math.sin(a) * 72}
              x2={100 + Math.cos(a) * 82}
              y2={100 + Math.sin(a) * 82}
              className="graduation"
            />
          </g>
        );
      })}
      <text x={22} y={114} className="petit">trop bas</text>
      <text x={178} y={114} className="petit" textAnchor="end">trop haut</text>
      {c != null && (
        <line
          x1={100}
          y1={100}
          x2={100}
          y2={28}
          transform={`rotate(${angle} 100 100)`}
          className={ok ? 'fleche ok' : 'fleche'}
        />
      )}
      <circle cx={100} cy={100} r={6} className="pivot" />
    </svg>
  );
}
