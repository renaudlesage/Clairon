import { useEffect, useRef, useState } from 'react';
import { useMicro } from '../micro.js';
import { NOTES, identifier, freqNote } from '../musique.js';
import { jouerNote } from '../audio.js';
import Portee from './Portee.jsx';

// Pratique guidée au micro : avance note par note quand la bonne note est tenue juste.
export default function Entraineur({ seq, ton, tol, tempo, onReussite, onFermer }) {
  const [actif, setActif] = useState(true);
  const [idx, setIdx] = useState(0);
  const [tenu, setTenu] = useState(0);
  const { lecture, erreur } = useMicro(actif);

  const tenuRef = useRef(0);
  const dernier = useRef(null);
  const attenteAttaque = useRef(false);
  const fini = useRef(false);

  // Sauter les silences
  useEffect(() => {
    if (idx < seq.length && seq[idx].n === 'R') setIdx((i) => i + 1);
  }, [idx, seq]);

  const cible = seq[idx];
  const besoin = cible && cible.n !== 'R' ? Math.min(1500, Math.max(250, cible.b * (60000 / tempo) * 0.6)) : 0;
  const id = lecture ? identifier(lecture.f, ton) : null;
  const juste = !!(id && cible && id.id === cible.n && Math.abs(id.cents) <= tol);

  useEffect(() => {
    const now = performance.now();
    const dt = dernier.current ? Math.min(now - dernier.current, 100) : 0;
    dernier.current = now;
    if (!cible || cible.n === 'R') return;

    // Deux notes identiques consécutives : il faut une nouvelle attaque (silence ou autre note).
    if (attenteAttaque.current) {
      if (!lecture || (id && id.id !== cible.n)) attenteAttaque.current = false;
      return;
    }
    if (juste) {
      tenuRef.current += dt;
      if (tenuRef.current >= besoin) {
        tenuRef.current = 0;
        let suiv = idx + 1;
        while (suiv < seq.length && seq[suiv].n === 'R') suiv++;
        if (suiv < seq.length && seq[suiv].n === cible.n && suiv === idx + 1) attenteAttaque.current = true;
        setIdx(idx + 1);
      }
      setTenu(tenuRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lecture]);

  const termine = idx >= seq.length;
  useEffect(() => {
    if (termine && !fini.current) {
      fini.current = true;
      setActif(false);
      onReussite?.();
    }
  }, [termine, onReussite]);

  const recommencer = () => {
    fini.current = false;
    tenuRef.current = 0;
    attenteAttaque.current = false;
    setTenu(0);
    setIdx(0);
    setActif(true);
  };

  let indication = 'Joue la note indiquée.';
  if (attenteAttaque.current) indication = 'Même note : relance-la avec un coup de langue.';
  else if (id && cible) {
    if (!id.id) indication = 'Entre deux notes : stabilise le son.';
    else if (id.id !== cible.n) {
      const haut = NOTES[id.id].harm > NOTES[cible.n].harm;
      indication = `Tu joues ${NOTES[id.id].nom} : ${haut ? 'relâche (plus grave)' : "accélère l'air (plus aigu)"}.`;
    } else if (!juste) indication = id.cents > 0 ? 'Bonne note, un peu haute.' : 'Bonne note, un peu basse.';
    else indication = 'Juste ! Tiens…';
  }

  return (
    <div className="carte entraineur">
      <div className="ligne-titre">
        <h3>Pratique au micro</h3>
        <button className="btn discret" onClick={onFermer}>
          Fermer
        </button>
      </div>
      {erreur && <p className="erreur">{erreur}</p>}
      <Portee seq={seq} actif={termine ? -1 : idx} juste={juste} />
      {termine ? (
        <div className="bravo">
          <p>🎉 Bravo, séquence réussie !</p>
          <button className="btn" onClick={recommencer}>
            Recommencer
          </button>
        </div>
      ) : (
        <>
          <div className="cible">
            <span className="cible-note">{cible && cible.n !== 'R' ? NOTES[cible.n].nom : '…'}</span>
            <span className="petit">
              {idx + 1}/{seq.length}
            </span>
            <button
              className="btn discret"
              onClick={() => cible && cible.n !== 'R' && jouerNote(freqNote(cible.n, ton), 1)}
            >
              🔊 Entendre
            </button>
          </div>
          <div className="barre">
            <div style={{ width: `${besoin ? Math.min(100, (tenu / besoin) * 100) : 0}%` }} />
          </div>
          <p className={juste ? 'indication ok' : 'indication'}>{lecture ? indication : 'En attente du son…'}</p>
          <p className="petit">Astuce : utilise des écouteurs si tu fais jouer l'appli en même temps.</p>
        </>
      )}
    </div>
  );
}
