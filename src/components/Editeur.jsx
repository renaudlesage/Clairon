import { useRef, useState } from 'react';
import { NOTES, ORDRE, freqNote } from '../musique.js';
import { jouerNote, jouerSequence } from '../audio.js';
import Portee from './Portee.jsx';

const DUREES = [
  [0.25, 'double croche'],
  [0.5, 'croche'],
  [0.75, 'croche pointée'],
  [1, 'noire'],
  [1.5, 'noire pointée'],
  [2, 'blanche'],
  [3, 'blanche pointée'],
  [4, 'ronde'],
];

// Saisie d'une sonnerie personnelle (ex. sonneries propres à une compagnie ou une société).
export default function Editeur({ ton, onEnregistrer, onAnnuler }) {
  const [titre, setTitre] = useState('');
  const [tempo, setTempo] = useState(80);
  const [duree, setDuree] = useState(1);
  const [seq, setSeq] = useState([]);
  const arret = useRef(null);

  const ajouter = (n) => {
    if (n !== 'R') jouerNote(freqNote(n, ton), 0.35);
    setSeq((s) => [...s, { n, b: duree }]);
  };

  const valide = titre.trim() && seq.length > 0;

  return (
    <div className="page">
      <button className="btn discret retour" onClick={onAnnuler}>
        ← Annuler
      </button>
      <h2>Nouvelle sonnerie</h2>
      <p className="conseil">Recopie une sonnerie depuis ta partition : choisis la durée, puis touche les notes dans l'ordre.</p>

      <label className="champ">
        Nom
        <input value={titre} onChange={(e) => setTitre(e.target.value)} placeholder="Ex. Ouverture du tir" />
      </label>

      <Portee seq={seq.length ? seq : [{ n: 'R', b: 4 }]} />

      <div className="carte">
        <p className="etiquette">Durée</p>
        <div className="puces">
          {DUREES.map(([b, nom]) => (
            <button key={b} className={duree === b ? 'puce on' : 'puce'} onClick={() => setDuree(b)}>
              {nom}
            </button>
          ))}
        </div>
        <p className="etiquette">Notes</p>
        <div className="clavier">
          {ORDRE.map((id) => (
            <button key={id} className="touche" onClick={() => ajouter(id)}>
              {NOTES[id].nom}
            </button>
          ))}
          <button className="touche silence" onClick={() => ajouter('R')}>
            Silence
          </button>
        </div>
        <div className="boutons">
          <button className="btn discret" disabled={!seq.length} onClick={() => setSeq((s) => s.slice(0, -1))}>
            ⌫ Effacer la dernière
          </button>
          <button
            className="btn discret"
            disabled={!seq.length}
            onClick={() => {
              arret.current?.();
              arret.current = jouerSequence(seq, ton, tempo);
            }}
          >
            ▶ Écouter
          </button>
        </div>
        <label className="tempo">
          Tempo <strong>{tempo}</strong>
          <input type="range" min={40} max={140} step={2} value={tempo} onChange={(e) => setTempo(Number(e.target.value))} />
        </label>
      </div>

      <button
        className="btn"
        disabled={!valide}
        onClick={() =>
          onEnregistrer({
            id: `p-${Date.now()}`,
            titre: titre.trim(),
            niveau: 'Perso',
            tempo,
            source: 'Ta sonnerie personnelle.',
            seq,
          })
        }
      >
        Enregistrer
      </button>
    </div>
  );
}
