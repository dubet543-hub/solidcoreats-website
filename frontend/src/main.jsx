import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/tokens.css';
import './index.css';
import App from './App.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';

// Module 03/04 dev-only previews. Same pattern for both: dynamically
// imported and only ever referenced inside `if (import.meta.env.DEV)`,
// so Vite's production build drops the dead branch (and the dynamic
// import inside it) entirely and emits no chunk for either — confirmed
// empty in `dist/` after `npm run build`. Neither is linked from the
// live site's nav or any other route.
const TokensPreview = import.meta.env.DEV ? lazy(() => import('./dev/TokensPreview.jsx')) : null;
const ComponentsPreview = import.meta.env.DEV ? lazy(() => import('./dev/ComponentsPreview.jsx')) : null;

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
        {import.meta.env.DEV && (
          <Route
            path="/_dev/components"
            element={
              <Suspense fallback={null}>
                <ComponentsPreview />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
