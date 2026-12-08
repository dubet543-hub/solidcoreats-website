import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/tokens.css';
import './index.css';
import App from './App.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';

// Module 03 design-system preview. Dynamically imported and only ever
// referenced inside this `if (import.meta.env.DEV)` check, so Vite's
// production build replaces the condition with `false`, drops the
// dead branch (and the dynamic import inside it) entirely, and emits
// no chunk for it — confirmed empty in `dist/` after `npm run build`.
// Never linked from the live site's nav or any other route.
const TokensPreview = import.meta.env.DEV ? lazy(() => import('./dev/TokensPreview.jsx')) : null;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        {import.meta.env.DEV && (
          <Route
            path="/_dev/tokens"
            element={
              <Suspense fallback={null}>
                <TokensPreview />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
