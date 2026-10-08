import { useState } from 'react';
import { EXERCICES, SONNERIES } from '../data.js';
import Editeur from '../components/Editeur.jsx';

function Liste({ items, progres, ouvrir }) {
  return (
    <ul className="liste">
      {items.map((it) => (
        <li key={it.id}>
          <button onClick={() => ouvrir(it)}>
            <span>{it.titre}</span>
            <span className="petit">
              {it.niveau}
              {progres.reussites[it.id] ? ` · ✓ ${progres.reussites[it.id]}×` : ''}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Pratique({ ton, progres, ouvrir, perso, setPerso }) {
  const [section, setSection] = useState('exercices');
  const [edition, setEdition] = useState(false);

  if (edition) {
    return (
      <Editeur
        ton={ton}
        onAnnuler={() => setEdition(false)}
        onEnregistrer={(s) => {
          setPerso([...perso, s]);
          setEdition(false);
          setSection('perso');
        }}
      />
    );
  }

  return (
    <div className="page">
      <h2>Pratique</h2>
      <div className="onglets">
        {[
          ['exercices', 'Exercices'],
          ['sonneries', 'Sonneries'],
          ['perso', 'Les miennes'],
        ].map(([k, l]) => (
          <button key={k} className={section === k ? 'on' : ''} onClick={() => setSection(k)}>
            {l}
          </button>
        ))}
      </div>

      {section === 'exercices' && <Liste items={EXERCICES} progres={progres} ouvrir={ouvrir} />}
      {section === 'sonneries' && <Liste items={SONNERIES} progres={progres} ouvrir={ouvrir} />}
      {section === 'perso' && (
        <>
          {perso.length ? (
            <Liste items={perso} progres={progres} ouvrir={ouvrir} />
          ) : (
            <p className="meta">Ajoute ici les sonneries de ta société ou de ta fanfare, recopiées depuis la partition.</p>
          )}
          <button className="btn" onClick={() => setEdition(true)}>
            + Nouvelle sonnerie
          </button>
        </>
      )}
    </div>
  );
}
