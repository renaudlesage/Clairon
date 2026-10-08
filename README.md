# Clairon — apprendre à sonner

Application web (React + Vite) pour apprendre le clairon : leçons, notes de référence, accordeur au micro, exercices, sonneries et pratique guidée qui écoute ce que tu joues.

## Fonctions

- **Leçons** : 8 leçons courtes (instrument naturel, posture, respiration, buzz, première note, liaisons, coup de langue, routine, cérémonie).
- **Notes** : les 6 notes du clairon sur portée, avec son de référence et conseils d'embouchure.
- **Accordeur** : détecte au micro la note jouée (Do grave → Do suraigu) et l'écart de justesse en cents.
- **Pratique** :
  - exercices (sons tenus, liaisons, échelle, coup de langue, rythmes pointés, aigu) ;
  - sonneries : *Extinction des feux (Taps)* (domaine public) et trois appels d'étude originaux ;
  - **Les miennes** : éditeur pour recopier ses propres sonneries depuis une partition.
  - Chaque séquence : écoute avec tempo réglable et décompte, ou **pratique au micro** (l'appli avance note par note quand la bonne note est tenue juste).
- **Réglages** : tonalité de l'instrument (Si♭, Do, Mi♭), exigence de justesse, remise à zéro.
- Progression (jours d'affilée, réussites, leçons lues) et sonneries perso conservées dans le navigateur (localStorage). Aucun backend.

Les partitions sont en notation écrite (en Do) ; les sons de référence et l'accordeur tiennent compte de la tonalité réglée.

## Démarrer

```bash
npm install
npm run dev
```

Fonctionne tel quel dans StackBlitz (importer le dépôt GitHub).

## Déployer sur Vercel

Importer le dépôt dans Vercel : framework **Vite**, commande `npm run build`, dossier `dist`. Le micro exige HTTPS, ce que Vercel fournit.

## Structure

```
src/
  musique.js      notes, tonalités, identification de hauteur, notation compacte
  audio.js        synthèse du son de clairon (Web Audio) et lecture des séquences
  micro.js        détection de hauteur par autocorrélation + hook useMicro
  data.js         leçons, exercices, sonneries, routine du jour
  stockage.js     persistance localStorage
  components/     Portee (portée SVG), Aiguille, Entraineur, Lecteur, Editeur
  pages/          Accueil, Lecons, Notes, Accordeur, Pratique
```

Ajouter une sonnerie au catalogue : une entrée dans `SONNERIES` (`src/data.js`) avec la notation `"G4:0.75 G4:0.25 C5:3 R:2"` (note:durée en temps, `R` = silence ; notes possibles C4 G4 C5 E5 G5 C6).
