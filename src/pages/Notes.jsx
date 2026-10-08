import { useState } from 'react';
import { NOTES, ORDRE, freqNote, nomReel } from '../musique.js';
import { jouerNote } from '../audio.js';
import Portee from '../components/Portee.jsx';

const CONSEILS = {
  C4: 'Lèvres très relâchées, bouche ouverte (« o »), beaucoup d’air lent. Souvent la plus dure au début.',
  G4: 'La note de départ la plus naturelle. Air calme, lèvres souples.',
  C5: 'Un peu plus de vitesse d’air que le Sol. Note pivot de la plupart des sonneries.',
  E5: 'Air plus rapide (« i »), coins des lèvres fermes. Naturellement un peu basse : vise le haut.',
  G5: 'Grande vitesse d’air, soutien du ventre. Ne pas écraser l’embouchure.',
  C6: 'Note d’expert. Repose-toi entre chaque essai, ne force jamais.',
};

export default function Notes({ ton }) {
  const [sel, setSel] = useState(1);
  const seq = ORDRE.map((n) => ({ n, b: 2 }));
  const id = ORDRE[sel];
  const f = freqNote(id, ton);

  const jouer = (i) => {
    setSel(i);
    jouerNote(freqNote(ORDRE[i], ton), 1.4);
  };

  return (
    <div className="page">
      <h2>Les notes du clairon</h2>
      <p className="meta">Touche une note pour l'entendre.</p>
      <Portee seq={seq} actif={sel} onNoteClick={jouer} />
      <div className="clavier">
        {ORDRE.map((n, i) => (
          <button key={n} className={i === sel ? 'touche on' : 'touche'} onClick={() => jouer(i)}>
            {NOTES[n].nom}
          </button>
        ))}
      </div>
      <div className="carte">
        <h3>{NOTES[id].nom}</h3>
        <p>{CONSEILS[id]}</p>
        <p className="petit">
          Son réel : {nomReel(f)} · {f.toFixed(1)} Hz · {NOTES[id].harm}e harmonique
        </p>
      </div>
    </div>
  );
}
