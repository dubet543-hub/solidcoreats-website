import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

/**
 * Reusable content snapshot against the Module 01 verbatim baseline
 * (see that module's report, §04 "Content baseline"). Every string
 * here is quoted exactly as audited — if one of these assertions
 * fails, the live site's copy changed and the baseline needs an
 * explicit, reviewed update, not a silent pass.
 */
describe('content baseline — verbatim strings from the Module 01 audit', () => {
  it('renders every section heading unchanged', () => {
    render(<MemoryRouter><App /></MemoryRouter>);

    const headings = [
      'Train to the',
      'Performance intelligence, not guesswork',
      'What it changes on the ground',
      'Choose your subscription',
      'Built by a practitioner',
      'Power your training with SOLIDCORE',
    ];
    for (const text of headings) {
      expect(screen.getByText(new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))).toBeInTheDocument();
    }
  });

  it('preserves the welcome banner copy verbatim', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(
      screen.getByText(/Welcome to SOLIDCORE ATS\. Right now, Solidcore ATS is built specifically for cricket\./)
    ).toBeInTheDocument();
  });

  it('preserves the hero lede verbatim', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(
      screen.getByText(/SOLIDCORE ATS turns daily athlete self-reporting into precise load management/)
    ).toBeInTheDocument();
  });

  it('preserves the promoter bio and credentials', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getByText('Dr. Vinay Manwatkar (PT)')).toBeInTheDocument();
    expect(screen.getByText(/years in athlete workload & wellness monitoring/)).toBeInTheDocument();
    // Appears twice by design — once in the stat pair, once in the bio
    // paragraph ("Two years of targeted field research...").
    expect(screen.getAllByText(/field research with fast bowlers/).length).toBeGreaterThanOrEqual(2);
  });

  it('preserves the Bio-Lab "Coming Soon" state', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getAllByText('Coming Soon').length).toBeGreaterThan(0);
  });
});
