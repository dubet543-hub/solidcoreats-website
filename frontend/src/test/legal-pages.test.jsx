import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Terms from '../pages/Terms.jsx';
import Privacy from '../pages/Privacy.jsx';
import { TERMS, PRIVACY, LEGAL_EFFECTIVE, LEGAL_OPERATOR } from '../legal/content.js';
import { SUPPORT_EMAIL } from '../constants.js';

/**
 * Module 08 regression coverage — the Terms & Privacy editorial
 * rebuild must preserve every word, heading, clause, date, link and
 * punctuation mark from `src/legal/content.js` exactly; only
 * presentation changed. Assertions here read directly from that
 * content source (not a hand-copied baseline) so they catch any
 * future drift between the rendered page and the source of truth
 * automatically, without needing a manual update each time.
 */

function renderPage(Page) {
  return render(<MemoryRouter><Page /></MemoryRouter>);
}

describe.each([
  ['Terms & Conditions', Terms, TERMS, 'Please read these terms carefully. Sections 3 to 6, 8 and 10 cover medical limitations, assumption of risk, tracking consent and liability — they affect your legal rights.'],
  ['Privacy Policy', Privacy, PRIVACY, 'How your training, recovery and body-composition data is collected, processed and controlled.'],
])('legal page — %s (Module 08 content preservation)', (title, Page, sections, intro) => {
  it('renders exactly one h1 matching the page title', () => {
    renderPage(Page);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(title);
  });

  it('renders the effective date and the intro paragraph verbatim', () => {
    renderPage(Page);
    expect(screen.getByText(`Effective ${LEGAL_EFFECTIVE}`)).toBeInTheDocument();
    expect(screen.getByText(intro)).toBeInTheDocument();
  });

  it('renders every section title as a numbered h2, in source order, with every paragraph verbatim', () => {
    const { container } = renderPage(Page);
    const items = container.querySelectorAll('.pos-legal-sec');
    expect(items).toHaveLength(sections.length);

    sections.forEach((s, i) => {
      const item = within(items[i]);
      const heading = item.getByRole('heading', { level: 2 });
      // Exact numeral + title text, independent of the whitespace the
      // `<span>{i+1}.</span> {title}` JSX produces between the nodes.
      expect(heading.textContent.replace(/\s+/g, ' ').trim()).toBe(`${i + 1}. ${s.title}`);

      const paragraphs = item.getAllByText((_, el) => el.tagName === 'P');
      expect(paragraphs.map((p) => p.textContent)).toEqual(s.body);
    });
  });

  it('flags exactly the sections marked `highlight: true` in the content source, no more and no fewer', () => {
    const { container } = renderPage(Page);
    const items = Array.from(container.querySelectorAll('.pos-legal-sec'));
    const flaggedIndexes = items
      .map((el, i) => (el.classList.contains('pos-legal-sec--flag') ? i : -1))
      .filter((i) => i !== -1);
    const expectedFlaggedIndexes = sections
      .map((s, i) => (s.highlight ? i : -1))
      .filter((i) => i !== -1);
    expect(flaggedIndexes).toEqual(expectedFlaggedIndexes);
  });

  it('preserves the footer: contact link, cross-links to both legal pages and home, and the copyright line', () => {
    renderPage(Page);
    const mailto = screen.getByRole('link', { name: SUPPORT_EMAIL });
    expect(mailto).toHaveAttribute('href', `mailto:${SUPPORT_EMAIL}`);

    expect(screen.getByRole('link', { name: 'Terms & Conditions' })).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'Back to site' })).toHaveAttribute('href', '/');

    expect(
      screen.getByText(new RegExp(`© ${new Date().getFullYear()} ${LEGAL_OPERATOR}`))
    ).toBeInTheDocument();
  });

  it('preserves the skip link and the back/logo navigation to home', () => {
    renderPage(Page);
    const skip = screen.getByRole('link', { name: 'Skip to content' });
    expect(skip).toHaveAttribute('href', '#legal-main');

    const back = screen.getByRole('link', { name: 'Back to home' });
    expect(back).toHaveAttribute('href', '/');

    const logoHome = screen.getByRole('link', { name: 'SOLIDCORE ATS home' });
    expect(logoHome).toHaveAttribute('href', '/');
  });

  it('sets the document title', () => {
    renderPage(Page);
    expect(document.title).toBe(`${title} · SOLIDCORE ATS`);
  });

  it('renders the main landmark with the id the skip link targets', () => {
    const { container } = renderPage(Page);
    const main = container.querySelector('main#legal-main');
    expect(main).toBeTruthy();
    expect(screen.getAllByRole('main')).toHaveLength(1);
  });
});

describe('legal pages — content source untouched (Module 08 scope check)', () => {
  it('Terms has 12 clauses, 3 of them flagged, matching the pre-Module-08 content audit', () => {
    expect(TERMS).toHaveLength(12);
    expect(TERMS.filter((s) => s.highlight)).toHaveLength(3);
  });

  it('Privacy has 8 sections, none flagged, matching the pre-Module-08 content audit', () => {
    expect(PRIVACY).toHaveLength(8);
    expect(PRIVACY.filter((s) => s.highlight)).toHaveLength(0);
  });
});
