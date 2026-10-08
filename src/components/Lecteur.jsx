import { useCallback, useEffect, useRef, useState } from 'react';
import { jouerSequence } from '../audio.js';
import { dureeTotale } from '../musique.js';
import Portee from './Portee.jsx';
import Entraineur from './Entraineur.jsx';

export default function Lecteur({ item, ton, tol, nbReussites, onReussite, onRetour, onSupprimer }) {
  const [tempo, setTempo] = useState(item.tempo);
  const [actif, setActif] = useState(-1);
  const [enLecture, setEnLecture] = useState(false);
  const [decompte, setDecompte] = useState(true);
  const [micro, setMicro] = useState(false);
  const arret = useRef(null);

  useEffect(() => () => arret.current?.(), []);

  const jouer = () => {
    if (enLecture) {
      arret.current?.();
      setEnLecture(false);
      return;
    }
    setMicro(false);
    setEnLecture(true);
    arret.current = jouerSequence(item.seq, ton, tempo, {
      decompte,
      onNote: setActif,
      onFin: () => setEnLecture(false),
    });
  };

  const reussite = useCallback(() => onReussite(), [onReussite]);
  const secondes = Math.round((dureeTotale(item.seq) * 60) / tempo);

  return (
    <div className="page">
      <button className="btn discret retour" onClick={onRetour}>
        ← Retour
      </button>
      <h2>{item.titre}</h2>
      <p className="meta">
        {item.niveau} · ≈ {secondes} s{nbReussites ? ` · réussi ${nbReussites}×` : ''}
      </p>
      {(item.conseil || item.source) && <p className="conseil">{item.conseil || item.source}</p>}

      {!micro && <Portee seq={item.seq} actif={actif} />}

      <div className="carte commandes">
        <label className="tempo">
          Tempo <strong>{tempo}</strong>
          <input
            type="range"
            min={40}
            max={140}
            step={2}
            value={tempo}
            disabled={enLecture}
            onChange={(e) => setTempo(Number(e.target.value))}
          />
        </label>
        <label className="case">
          <input type="checkbox" checked={decompte} onChange={(e) => setDecompte(e.target.checked)} />
          Décompte de 4 temps
        </label>
        <div className="boutons">
          <button className="btn" onClick={jouer}>
            {enLecture ? '■ Arrêter' : '▶ Écouter'}
          </button>
          <button
            className="btn secondaire"
            onClick={() => {
              arret.current?.();
              setEnLecture(false);
              setMicro(true);
            }}
          >
            🎙️ Jouer au micro
          </button>
        </div>
      </div>

      {micro && (
        <Entraineur
          seq={item.seq}
          ton={ton}
          tol={tol}
          tempo={tempo}
          onReussite={reussite}
          onFermer={() => setMicro(false)}
        />
      )}

      {onSupprimer && (
        <button className="btn danger" onClick={onSupprimer}>
          Supprimer cette sonnerie
        </button>
      )}
    </div>
  );
}
