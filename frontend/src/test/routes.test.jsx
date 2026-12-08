import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import App from '../App.jsx';
import Terms from '../pages/Terms.jsx';
import Privacy from '../pages/Privacy.jsx';

/**
 * Covers Module 04 §16 "availability of all three existing routes".
 * Mirrors main.jsx's actual route table (minus the dev-only routes,
 * which are build-time excluded and verified separately by
 * scripts/verify-prod-exclusion.mjs against a real `vite build`).
 */
function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<App />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('public routes', () => {
  it('/ renders the homepage', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1, name: /Train to the/i })).toBeInTheDocument();
  });

  it('/terms renders the Terms & Conditions page', () => {
    renderAt('/terms');
    expect(screen.getByRole('heading', { level: 1, name: 'Terms & Conditions' })).toBeInTheDocument();
  });

  it('/privacy renders the Privacy Policy page', () => {
    renderAt('/privacy');
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument();
  });

  it('an unknown path falls through to the homepage (catch-all), not a 404', () => {
    renderAt('/this-route-does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: /Train to the/i })).toBeInTheDocument();
  });
});
