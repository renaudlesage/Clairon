import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import { appliquerAffichage, lireAffichage } from './affichage.js';

// Choix d'affichage de l'appareil (Auto, Clair, Sombre), avant le premier rendu
appliquerAffichage(lireAffichage());

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
