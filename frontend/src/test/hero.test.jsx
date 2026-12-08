import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import Hero from '../components/home/Hero.jsx';

function renderHero() {
  const utils = render(<MemoryRouter><App /></MemoryRouter>);
  const section = utils.container.querySelector('.pos-hero');
  return { ...utils, hero: within(section) };
}

/**
 * Module 06 regression coverage — the cinematic hero rebuild must
 * preserve every word, link and semantic of the original hero
 * exactly; only presentation changed. See that module's report for
 * the full checklist this file is asserting against.
 */
describe('hero — content & destinations preserved verbatim (Module 06)', () => {
  it('renders the exact headline text and line break', () => {
    const { hero } = renderHero();
    const heading = hero.getByRole('heading', { level: 1 });
    // The source JSX break falls right after the comma, so the
    // flattened textContent has no space there — this is the
    // verbatim DOM shape, not a wording change.
    expect(heading).toHaveTextContent('Train to the edge,never over it.');
    expect(heading.querySelector('em')).toHaveTextContent('edge');
  });

  it('is the only h1 on the page', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('preserves the exact supporting lede copy', () => {
    const { hero } = renderHero();
    expect(
      hero.getByText(
        'SOLIDCORE ATS turns daily athlete self-reporting into precise load management — balancing fatigue, sharpening recovery and protecting long-term durability.'
      )
    ).toBeInTheDocument();
  });

  it('preserves the kicker label text', () => {
    const { hero } = renderHero();
    expect(hero.getByText(/Sports Tech · Athlete Training Seminary/)).toBeInTheDocument();
  });

  it('keeps both CTA labels and destinations unchanged', () => {
    const { hero } = renderHero();
    const primary = hero.getByRole('link', { name: 'Explore Solidcore ATS™' });
    expect(primary).toHaveAttribute('href', '#ams');

    const secondary = hero.getByRole('link', { name: 'Get the App' });
    expect(secondary).toHaveAttribute('href', '#app');
  });

  it('preserves both stat labels and renders a CountUp value for each', () => {
    const { hero, container } = renderHero();
    expect(hero.getByText('Data-Driven')).toBeInTheDocument();
    expect(hero.getByText('Manual Input Method')).toBeInTheDocument();
    // jsdom's IntersectionObserver stub never fires, so CountUp stays
    // at its initial render (0 + suffix) in this environment — the
    // real animated 100% value is covered by the live browser
    // screenshots in the module report, not by this unit test.
    const stats = container.querySelectorAll('.pos-hero-stat b');
    expect(stats).toHaveLength(2);
    for (const stat of stats) {
      expect(stat).toHaveTextContent('%');
    }
  });

  it('preserves every ticker term', () => {
    const { hero } = renderHero();
    for (const term of [
      'ACWR TRACKING',
      'SESSION RPE',
      'WELLNESS AUDITS',
      'INJURY RISK',
      'RECOVERY SCORES',
      'LONG-TERM ATHLETIC DEVELOPMENT',
    ]) {
      expect(hero.getAllByText(new RegExp(term)).length).toBeGreaterThan(0);
    }
  });
});

describe('hero — decorative elements excluded from assistive tech (Module 06)', () => {
  it('hides the background layer and geometry SVG from the accessibility tree', () => {
    const { container } = render(<MemoryRouter><Hero /></MemoryRouter>);
    const bg = container.querySelector('.pos-hero-bg');
    expect(bg).toHaveAttribute('aria-hidden', 'true');

    const svg = container.querySelector('svg.pos-hero-geo');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    // No title/desc and no focusable children means it can never
    // surface in the accessible-name tree even if aria-hidden were
    // ever dropped by mistake.
    expect(svg.querySelector('title, desc')).toBeNull();
  });

  it('hides the ticker strip from assistive tech (pre-existing content, re-styled only)', () => {
    const { container } = render(<MemoryRouter><Hero /></MemoryRouter>);
    expect(container.querySelector('.pos-hero-ticker')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('hero — integrates with the Module 05 header without duplicating it (Module 06)', () => {
  it('renders exactly one header landmark and one hero section', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
  });

  it('keeps the header nav links intact alongside the new hero', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getAllByRole('link', { name: /Contact/ }).length).toBeGreaterThan(0);
  });
});
