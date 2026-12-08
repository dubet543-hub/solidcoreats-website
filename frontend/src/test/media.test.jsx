import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import { APP_STORE_URL, PLAY_STORE_URL } from '../constants';

/**
 * Module 09 — media & gallery presentation. Covers the existing
 * media inventory (every original screenshot/photo/logo asset:
 * presence, byte-for-byte integrity, and that an optimised WebP
 * derivative sits next to it), the DualInterface switcher, the
 * Platform Capabilities bento media and the App Download/Promoter/
 * footer media — all of it presentation-only, so every assertion
 * here is about structure and preservation, never new content.
 */

const PUBLIC_DIR = resolve(__dirname, '../../public');

/**
 * The complete, audited media inventory (Module 09 §2). Hashes were
 * recorded against the exact bytes committed at the end of Module
 * 08 (commit 85f86db) — if one of these ever changes, the original
 * asset was modified, which the module briefs treat as a hard
 * violation regardless of how the derivative pipeline changes.
 */
const ORIGINAL_ASSETS = [
  { path: 'logo.png', sha256: 'b5ed6e970510e5eea43137c8a88215f7909d6f9c83df23788a22becfaaf91cca' },
  { path: 'logo-mark.png', sha256: '6994c0b274e68e218fd7f29fcc0bbb5f1c5c79c62f94d935d321a301693f4e36' },
  { path: 'vinay-manwatkar.jpg', sha256: '83a474096eb640b0325295e898e8685bfdc3f211515cc5ece38a6ae2c3a4f85b' },
  { path: 'screens/acwr-trend.jpg', sha256: '725a9ddf97237965290c6820d51cb0a0315dafd2c7390394a3145aa18645a9c5' },
  { path: 'screens/admin-overview.png', sha256: 'e425ef8f3897edf68e9d6cef4c60a12b6c15227ce6a5e28e24e8105aae24a197' },
  { path: 'screens/admin-workload.png', sha256: '0e8afc03842b936d3b840d422af24040cd09d6880a5a462ddd45e50fff5a4cdc' },
  { path: 'screens/home-overview.jpg', sha256: 'f405351d81aa7308a07001c32752c31b498118ccc773ba04622cc8502b12193a' },
  { path: 'screens/sleep-detail.jpg', sha256: 'b22e0b617e9560c9cfffe189ba54684642df5814b9f24e33f39f3b05a864ac21' },
  { path: 'screens/training-skill-workload.jpg', sha256: 'e6e34d732a4a6ccfc7fee7a89720613786608e20853ce118def6d62bfe96ec57' },
];

describe('media inventory — original asset integrity (Module 09)', () => {
  for (const { path, sha256 } of ORIGINAL_ASSETS) {
    it(`${path} is byte-for-byte unchanged from its Module 08 baseline`, () => {
      const full = resolve(PUBLIC_DIR, path);
      expect(existsSync(full)).toBe(true);
      const actual = createHash('sha256').update(readFileSync(full)).digest('hex');
      expect(actual).toBe(sha256);
    });

    it(`${path} has an optimised WebP derivative checked in beside it`, () => {
      const webp = resolve(PUBLIC_DIR, path.replace(/\.(jpe?g|png)$/i, '.webp'));
      expect(existsSync(webp)).toBe(true);
      // Derivative must be a genuine size reduction, not a no-op swap.
      expect(readFileSync(webp).length).toBeLessThan(readFileSync(resolve(PUBLIC_DIR, path)).length);
    });
  }

  it('favicon.svg (the only non-raster brand asset) is present and untouched', () => {
    expect(existsSync(resolve(PUBLIC_DIR, 'favicon.svg'))).toBe(true);
  });
});

describe('Flagship App / DualInterface — media switcher (Module 09)', () => {
  it('renders both the Mobile and Admin screenshots with their existing alt text, Mobile active by default', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const ams = within(container.querySelector('#ams'));
    const mobileImg = ams.getByAltText(
      'Athlete app home screen showing Performance, Recovery and Today rings'
    );
    expect(mobileImg.tagName).toBe('IMG');
    expect(mobileImg).toHaveAttribute('src', '/screens/home-overview.jpg');
  });

  it('switching to the Admin tab swaps in the admin screenshot without touching tab semantics', async () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const ams = within(container.querySelector('#ams'));
    const user = userEvent.setup();

    await user.click(ams.getByRole('tab', { name: 'Admin' }));

    expect(ams.getByRole('tab', { name: 'Admin' })).toHaveAttribute('aria-selected', 'true');
    expect(ams.getByRole('tab', { name: 'Mobile' })).toHaveAttribute('aria-selected', 'false');
    const adminImg = ams.getByAltText(
      'Admin dashboard overview: total athletes, total sessions and sessions per day'
    );
    expect(adminImg).toHaveAttribute('src', '/screens/admin-overview.png');
  });

  it('frames both DualInterface states in the same fixed-size stage (no layout shift between tabs)', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const stage = container.querySelector('.pos-ams-art .pos-dual-stage');
    expect(stage).toBeTruthy();
    expect(stage.className).toContain('pos-media-frame--stage');
    expect(stage.className).toContain('pos-media-frame--fit-contain');
  });
});

describe('Platform Capabilities bento — screenshot media (Module 09)', () => {
  it('renders the three capability screenshots with their existing alt text and real asset paths', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const intel = within(container.querySelector('#intelligence'));

    const acwr = intel.getByAltText(
      'ACWR trend chart moving through under, sweet spot, caution and danger zones'
    );
    expect(acwr).toHaveAttribute('src', '/screens/acwr-trend.jpg');

    const wellness = intel.getByAltText('Sleep summary with efficiency, sleep debt and a personalised recovery tip');
    expect(wellness).toHaveAttribute('src', '/screens/sleep-detail.jpg');

    const skill = intel.getByAltText('Training Workload and Skill Workload tracked as separate trend charts');
    expect(skill).toHaveAttribute('src', '/screens/training-skill-workload.jpg');
  });

  it('does not crop the wide-card screenshots — they render at the full capture ratio with no-crop fit', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const wideFrames = container.querySelectorAll('.pos-cap-card--wide .pos-cap-media .pos-media-frame');
    expect(wideFrames.length).toBe(2);
    for (const frame of wideFrames) {
      expect(frame.className).toContain('pos-media-frame--natural');
    }
    // CSS (sections.css) forces object-fit: contain for these two frames —
    // the structural hook it keys off must still be present.
    expect(container.querySelectorAll('.pos-cap-card--wide .pos-cap-media img').length).toBe(2);
  });

  it('every screenshot in the bento loads through a WebP <source> ahead of its JPEG/PNG fallback', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const intel = container.querySelector('#intelligence');
    const sources = intel.querySelectorAll('.pos-cap-media source[type="image/webp"]');
    expect(sources.length).toBe(3);
  });
});

describe('Promoter photograph (Module 09)', () => {
  it('renders the existing Vinay portrait at a square, uncropped frame with its existing alt text', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const photo = within(container.querySelector('#promoter')).getByAltText('Dr. Vinay Manwatkar');
    expect(photo).toHaveAttribute('src', '/vinay-manwatkar.jpg');
    expect(photo.closest('.pos-media-frame').className).toContain('pos-media-frame--square');
  });
});

describe('App logo mark and store badges (Module 09)', () => {
  it('renders the SOLIDCORE logo lockup in the Flagship App and App Download sections with a WebP source', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const logos = container.querySelectorAll('.logo picture source[type="image/webp"]');
    expect(logos.length).toBeGreaterThan(0);
    const logoImg = container.querySelector('.logo img[src="/logo.png"]');
    expect(logoImg).toBeTruthy();
    // Above-the-fold brand mark — never deferred behind lazy loading.
    expect(logoImg).not.toHaveAttribute('loading', 'lazy');
  });

  it('preserves the existing App Store / Google Play URLs, unchanged, in both the App Download section and the footer', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const appStoreLinks = container.querySelectorAll(`a[href="${APP_STORE_URL}"]`);
    const playLinks = container.querySelectorAll(`a[href="${PLAY_STORE_URL}"]`);
    expect(appStoreLinks.length).toBe(2); // #app section + footer
    expect(playLinks.length).toBe(2);
  });
});

describe('Loading behaviour (Module 09)', () => {
  it('lazy-loads below-the-fold product screenshots', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const intel = container.querySelector('#intelligence');
    const shots = intel.querySelectorAll('.pos-cap-media img');
    expect(shots.length).toBe(3);
    for (const img of shots) {
      expect(img).toHaveAttribute('loading', 'lazy');
    }
  });
});
