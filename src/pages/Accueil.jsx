import { EXERCICES, SONNERIES, ROUTINE, LECONS } from '../data.js';
import { serie, aujourdhui } from '../stockage.js';

export default function Accueil({ progres, aller, ouvrir }) {
  const jours = serie(progres.jours);
  const totalReussites = Object.values(progres.reussites).reduce((a, b) => a + b, 0);
  const lues = progres.lecons.length;
  const tous = [...EXERCICES, ...SONNERIES];
  const fait = progres.jours.includes(aujourdhui());

  return (
    <div className="page">
      <header className="hero">
        <h1>Clairon</h1>
        <p>Apprends à sonner, note après note.</p>
      </header>

      <div className="stats">
        <div>
          <strong>{jours}</strong>
          <span>jour{jours > 1 ? 's' : ''} d'affilée</span>
        </div>
        <div>
          <strong>{totalReussites}</strong>
          <span>réussites au micro</span>
        </div>
        <div>
          <strong>
            {lues}/{LECONS.length}
          </strong>
          <span>leçons lues</span>
        </div>
      </div>

      {lues < 4 && (
        <button className="carte appel" onClick={() => aller('lecons')}>
          <strong>Tu débutes ?</strong>
          <span>Commence par les leçons : posture, buzz, première note.</span>
        </button>
      )}

      <h2>Routine du jour {fait && <span className="badge">✓ faite</span>}</h2>
      <p className="meta">≈ 15 minutes. Commence par 2 minutes de buzz à l'embouchure.</p>
      <ol className="liste">
        {ROUTINE.map((id) => {
          const it = tous.find((x) => x.id === id);
          return (
            <li key={id}>
              <button onClick={() => ouvrir(it)}>
                <span>{it.titre}</span>
                <span className="petit">{progres.reussites[id] ? `✓ ${progres.reussites[id]}×` : it.niveau}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
