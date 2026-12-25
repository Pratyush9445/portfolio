import './styles/globals.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router';
import App from './App';

const root = document.getElementById('root')!;
const Router = __SINGLE_FILE__ ? MemoryRouter : BrowserRouter;
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);

// Production pages are prerendered, so they hydrate. The dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
