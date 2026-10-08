import { useState } from 'react';
import { LECONS } from '../data.js';

export default function Lecons({ progres, marquerLecon }) {
  const [ouverte, setOuverte] = useState(null);
  const l = LECONS.find((x) => x.id === ouverte);

  if (l) {
    const i = LECONS.indexOf(l);
    const suivante = LECONS[i + 1];
    return (
      <div className="page">
        <button className="btn discret retour" onClick={() => setOuverte(null)}>
          ← Leçons
        </button>
        <p className="meta">
          Leçon {i + 1} · {l.duree}
        </p>
        <h2>{l.titre}</h2>
        {l.corps.map((p, k) => (
          <p key={k}>{p}</p>
        ))}
        {l.etapes && (
          <ol className="etapes">
            {l.etapes.map((e, k) => (
              <li key={k}>{e}</li>
            ))}
          </ol>
        )}
        <button
          className="btn"
          onClick={() => {
            marquerLecon(l.id);
            setOuverte(suivante ? suivante.id : null);
            window.scrollTo(0, 0);
          }}
        >
          {suivante ? 'Compris, leçon suivante →' : 'Compris !'}
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Leçons</h2>
      <ol className="liste">
        {LECONS.map((x, i) => (
          <li key={x.id}>
            <button onClick={() => setOuverte(x.id)}>
              <span>
                {i + 1}. {x.titre}
              </span>
              <span className="petit">{progres.lecons.includes(x.id) ? '✓' : x.duree}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
