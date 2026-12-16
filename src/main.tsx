import '@/styles/globals.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { getNormalizedBasePath } from '@/lib/utils';

const rootEl = document.getElementById('root');

if (!rootEl) {
  throw new Error('找不到 #root 掛載節點');
}

const basePath = getNormalizedBasePath();
const routerBasename = basePath === '/' ? '/' : basePath.replace(/\/$/, '');

const appNode = (
  <StrictMode>
    <BrowserRouter basename={routerBasename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const hasPrerenderedContent =
  rootEl.innerHTML.trim() !== '' &&
  rootEl.innerHTML.trim() !== '<!--app-html-->';

if (hasPrerenderedContent) {
  hydrateRoot(rootEl, appNode);
} else {
  createRoot(rootEl).render(appNode);
}
