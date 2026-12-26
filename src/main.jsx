import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles.css';
import { pages } from './pages.js';

// Each built page already contains its HTML; React takes it over for the buttons and video.
const root = document.getElementById('root');
let key = root.dataset.page;
if (!pages[key]) {
  // Dev server (npm run dev): pick the page from the address, e.g. /terms.html
  const file = window.location.pathname.split('/').pop() || 'index.html';
  key = Object.keys(pages).find((k) => pages[k].file === file) || 'home';
}
const { Component } = pages[key];
if (root.firstElementChild) hydrateRoot(root, <Component />);
else createRoot(root).render(<Component />);
