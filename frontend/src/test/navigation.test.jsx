import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import { APP_STORE_URL, PLAY_STORE_URL } from '../constants.js';

describe('navigation destinations', () => {
  it('every header nav link points at its existing section anchor', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    const expected = {
      'Solidcore ATS™': '#ams',
      Intelligence: '#intelligence',
      'The Hub': '#hub',
      Plans: '#plans',
      'Get the App': '#app',
      Promoter: '#promoter',
      Contact: '#contact',
    };
    for (const [label, hash] of Object.entries(expected)) {
      const links = screen.getAllByRole('link', { name: label });
      expect(links.some((l) => l.getAttribute('href') === hash)).toBe(true);
    }
  });

  it('footer legal links route to /terms and /privacy', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getAllByRole('link', { name: 'Terms & Conditions' })[0]).toHaveAttribute('href', '/terms');
    expect(screen.getAllByRole('link', { name: 'Privacy Policy' })[0]).toHaveAttribute('href', '/privacy');
  });
});

describe('app store links', () => {
  it('App Store badges point at the real, live App Store URL and open in a new tab', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    const links = screen.getAllByRole('link', { name: /Download Solidcore ATS on the App Store/i });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('href', APP_STORE_URL);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer');
    }
  });

  it('Google Play badges point at the real, live Play Store URL and open in a new tab', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    const links = screen.getAllByRole('link', { name: /Get Solidcore ATS on Google Play/i });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('href', PLAY_STORE_URL);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer');
    }
  });
});
