import { useEffect, useRef } from 'react';
import { NOTES } from '../musique.js';

const ECART = 5; // demi-interligne en px
const BASE = 100; // y de la 1re ligne (Mi)
const H = 150;
const y = (pas) => BASE - pas * ECART;

const largeur = (b) => 30 + Math.min(b, 4) * 12;
const pointee = (b) => [0.75, 1.5, 3].includes(b);
const crochets = (b) => (b <= 0.25 ? 2 : b < 1 ? 1 : 0);

export default function Portee({ seq, actif = -1, juste = false, onNoteClick }) {
  const boite = useRef(null);
  const xs = [];
  let x = 54;
  seq.forEach((n) => {
    xs.push(x);
    x += largeur(n.b);
  });
  const W = Math.max(x + 16, 280);

  useEffect(() => {
    if (actif < 0 || !boite.current) return;
    const el = boite.current;
    const cible = xs[actif] - el.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, cible), behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actif]);

  return (
    <div className="portee" ref={boite}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Portée">
        {[0, 2, 4, 6, 8].map((p) => (
          <line key={p} x1={6} x2={W - 6} y1={y(p)} y2={y(p)} className="ligne" />
        ))}
        <text x={8} y={y(0) + 9} className="cle">
          𝄞
        </text>
        <line x1={W - 6} x2={W - 6} y1={y(8)} y2={y(0)} className="ligne epaisse" />

        {seq.map((n, i) => {
          const cx = xs[i];
          const etat = i === actif ? (juste ? 'note juste' : 'note active') : 'note';
          if (n.n === 'R') {
            return (
              <g key={i} className={etat}>
                {n.b >= 2 ? (
                  <rect x={cx - 6} y={n.b >= 4 ? y(6) : y(4) - 5} width={12} height={5} />
                ) : (
                  <path d={`M${cx - 3} ${y(6)} l6 7 -6 6 6 7`} className="soupir" />
                )}
                {onNoteClick && <rect x={cx - 14} y={0} width={28} height={H} fill="transparent" />}
              </g>
            );
          }
          const note = NOTES[n.n];
          const ny = y(note.pas);
          const creuse = n.b >= 2;
          const hampe = n.b < 4;
          const bas = note.pas >= 4;
          const supp = [];
          for (let p = -2; p >= note.pas; p -= 2) supp.push(p);
          for (let p = 10; p <= note.pas; p += 2) supp.push(p);
          const hx = bas ? cx - 5.5 : cx + 5.5;
          const hy2 = bas ? ny + 32 : ny - 32;
          return (
            <g
              key={i}
              className={etat}
              onClick={onNoteClick ? () => onNoteClick(i) : undefined}
              style={onNoteClick ? { cursor: 'pointer' } : undefined}
            >
              {onNoteClick && <rect x={cx - 16} y={0} width={32} height={H} fill="transparent" />}
              {supp.map((p) => (
                <line key={p} x1={cx - 10} x2={cx + 10} y1={y(p)} y2={y(p)} className="ligne" />
              ))}
              <ellipse
                cx={cx}
                cy={ny}
                rx={6.2}
                ry={4.4}
                transform={`rotate(-20 ${cx} ${ny})`}
                className={creuse ? 'tete creuse' : 'tete'}
              />
              {hampe && <line x1={hx} x2={hx} y1={ny} y2={hy2} className="hampe" />}
              {Array.from({ length: crochets(n.b) }).map((_, k) => {
                const fy = hy2 + (bas ? -k * 7 : k * 7);
                return (
                  <path
                    key={k}
                    d={bas ? `M${hx} ${fy} q8 -6 7 -16` : `M${hx} ${fy} q8 6 7 16`}
                    className="crochet"
                  />
                );
              })}
              {pointee(n.b) && <circle cx={cx + 11} cy={note.pas % 2 === 0 ? ny - 3 : ny} r={1.8} className="point" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
