import { useCallback, useState } from 'react';
import { usePersistant, aujourdhui } from './stockage.js';
import { TONALITES } from './musique.js';
import Accueil from './pages/Accueil.jsx';
import Lecons from './pages/Lecons.jsx';
import Notes from './pages/Notes.jsx';
import Accordeur from './pages/Accordeur.jsx';
import Pratique from './pages/Pratique.jsx';
import Lecteur from './components/Lecteur.jsx';
import { LIBELLE, appliquerAffichage, lireAffichage } from './affichage.js';

const ONGLETS = [
  ['accueil', 'Accueil', '🏠'],
  ['lecons', 'Leçons', '📖'],
  ['notes', 'Notes', '🎵'],
  ['accordeur', 'Accordeur', '🎙️'],
  ['pratique', 'Pratique', '🎺'],
];

const PROGRES_VIDE = { jours: [], reussites: {}, lecons: [] };

export default function App() {
  const [onglet, setOnglet] = useState('accueil');
  const [ouvert, setOuvert] = useState(null);
  const [reglages, setReglages] = useState(false);
  const [affichage, setAffichage] = useState(lireAffichage);
  const [ton, setTon] = usePersistant('clairon.tonalite', 'sib');
  const [tol, setTol] = usePersistant('clairon.tolerance', 25);
  const [progres, setProgres] = usePersistant('clairon.progres', PROGRES_VIDE);
  const [perso, setPerso] = usePersistant('clairon.sonneries', []);

  const marquer = useCallback(
    (id) =>
      setProgres((p) => ({
        ...p,
        jours: p.jours.includes(aujourdhui()) ? p.jours : [...p.jours, aujourdhui()].slice(-400),
        reussites: { ...p.reussites, [id]: (p.reussites[id] || 0) + 1 },
      })),
    [setProgres],
  );

  const marquerLecon = (id) =>
    setProgres((p) => (p.lecons.includes(id) ? p : { ...p, lecons: [...p.lecons, id] }));

  const aller = (o) => {
    setOuvert(null);
    setOnglet(o);
    window.scrollTo(0, 0);
  };
  const ouvrir = (it) => {
    setOuvert(it);
    window.scrollTo(0, 0);
  };

  let contenu;
  if (ouvert) {
    const estPerso = perso.some((s) => s.id === ouvert.id);
    contenu = (
      <Lecteur
        key={ouvert.id}
        item={ouvert}
        ton={ton}
        tol={tol}
        nbReussites={progres.reussites[ouvert.id] || 0}
        onReussite={() => marquer(ouvert.id)}
        onRetour={() => setOuvert(null)}
        onSupprimer={
          estPerso
            ? () => {
                if (window.confirm(`Supprimer « ${ouvert.titre} » ?`)) {
                  setPerso(perso.filter((s) => s.id !== ouvert.id));
                  setOuvert(null);
                }
              }
            : undefined
        }
      />
    );
  } else if (onglet === 'accueil') contenu = <Accueil progres={progres} aller={aller} ouvrir={ouvrir} />;
  else if (onglet === 'lecons') contenu = <Lecons progres={progres} marquerLecon={marquerLecon} />;
  else if (onglet === 'notes') contenu = <Notes ton={ton} />;
  else if (onglet === 'accordeur') contenu = <Accordeur ton={ton} tol={tol} />;
  else contenu = <Pratique ton={ton} progres={progres} ouvrir={ouvrir} perso={perso} setPerso={setPerso} />;

  return (
    <div className="app">
      <button className="reglages-btn" aria-label="Réglages" onClick={() => setReglages(true)}>
        ⚙️
      </button>
      <main>{contenu}</main>

      <nav className="nav">
        {ONGLETS.map(([k, l, ico]) => (
          <button key={k} className={onglet === k && !ouvert ? 'on' : ''} onClick={() => aller(k)}>
            <span className="ico">{ico}</span>
            <span>{l}</span>
          </button>
        ))}
      </nav>

      {reglages && (
        <div className="voile" onClick={() => setReglages(false)}>
          <div className="modale" onClick={(e) => e.stopPropagation()}>
            <h3>Réglages</h3>
            <p className="etiquette">Tonalité de mon clairon</p>
            <div className="puces">
              {Object.entries(TONALITES).map(([k, t]) => (
                <button key={k} className={ton === k ? 'puce on' : 'puce'} onClick={() => setTon(k)}>
                  {t.label}
                </button>
              ))}
            </div>
            <p className="etiquette">Exigence de justesse (micro)</p>
            <div className="puces">
              {[
                [40, 'Indulgente'],
                [25, 'Normale'],
                [15, 'Stricte'],
              ].map(([v, l]) => (
                <button key={v} className={tol === v ? 'puce on' : 'puce'} onClick={() => setTol(v)}>
                  {l} (±{v} cents)
                </button>
              ))}
            </div>
            <p className="etiquette">Affichage</p>
            <div className="puces">
              {['auto', 'clair', 'sombre'].map((c) => (
                <button
                  key={c}
                  className={affichage === c ? 'puce on' : 'puce'}
                  onClick={() => {
                    appliquerAffichage(c);
                    setAffichage(c);
                  }}
                >
                  {LIBELLE[c]}
                </button>
              ))}
            </div>
            <button
              className="btn danger"
              onClick={() => window.confirm('Remettre la progression à zéro ?') && setProgres(PROGRES_VIDE)}
            >
              Réinitialiser la progression
            </button>
            <button className="btn" onClick={() => setReglages(false)}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
