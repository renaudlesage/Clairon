import { useState } from 'react';
import { useMicro } from '../micro.js';
import { NOTES, ORDRE, identifier, nomReel, freqNote } from '../musique.js';
import { jouerNote } from '../audio.js';
import Aiguille from '../components/Aiguille.jsx';

export default function Accordeur({ ton, tol }) {
  const [actif, setActif] = useState(false);
  const { lecture, erreur } = useMicro(actif);
  const id = lecture ? identifier(lecture.f, ton) : null;
  const juste = id?.id && Math.abs(id.cents) <= tol;

  return (
    <div className="page">
      <h2>Accordeur</h2>
      <p className="meta">Joue une note : l'appli te dit laquelle et si elle est juste.</p>

      {!actif ? (
        <button className="btn grand" onClick={() => setActif(true)}>
          🎙️ Activer le micro
        </button>
      ) : (
        <button className="btn discret" onClick={() => setActif(false)}>
          Couper le micro
        </button>
      )}
      {erreur && <p className="erreur">{erreur}</p>}

      <div className="carte accordeur">
        <div className={juste ? 'note-lue ok' : 'note-lue'}>{id?.id ? NOTES[id.id].nom : actif ? '—' : ''}</div>
        <Aiguille cents={id?.id ? id.cents : null} tol={tol} />
        <p className="petit">
          {lecture
            ? `${id?.id ? `${id.cents > 0 ? '+' : ''}${Math.round(id.cents)} cents · ` : ''}${lecture.f.toFixed(1)} Hz · son réel ${nomReel(lecture.f)}`
            : actif
              ? 'En attente du son…'
              : ''}
        </p>
      </div>

      <div className="echelle">
        {[...ORDRE].reverse().map((n) => (
          <button key={n} className={id?.id === n ? 'barreau on' : 'barreau'} onClick={() => jouerNote(freqNote(n, ton), 1.2)}>
            <span>{NOTES[n].nom}</span>
            <span className="petit">🔊</span>
          </button>
        ))}
      </div>
    </div>
  );
}
