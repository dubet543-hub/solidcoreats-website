import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

describe('Module 05: mobile menu', () => {
  it('opens on toggle click, exposes dialog semantics, and moves focus into the panel', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);

    const toggle = screen.getByRole('button', { name: 'Open menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const dialog = screen.getByRole('dialog', { name: 'Site menu' });
    expect(dialog).toBeVisible();
    // First focusable inside the panel is its own close button, per
    // Header.jsx's `focusables[0]?.focus()` on open.
    expect(document.activeElement).toHaveAccessibleName('Close menu');
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('contains every existing nav destination plus the CTA, reachable and unchanged', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    const dialog = screen.getByRole('dialog', { name: 'Site menu' });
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
      expect(within(dialog).getByRole('link', { name: label })).toHaveAttribute('href', hash);
    }
    expect(within(dialog).getByRole('link', { name: 'Request Access' })).toHaveAttribute('href', '#contact');
  });

  it('Escape closes the menu, releases the body scroll lock, and restores focus to the toggle', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);

    const toggle = screen.getByRole('button', { name: 'Open menu' });
    await user.click(toggle);
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog', { name: 'Site menu' })).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(toggle);
  });

  it('clicking the panel close button closes the menu and restores focus to the toggle', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);

    const toggle = screen.getByRole('button', { name: 'Open menu' });
    await user.click(toggle);
    const closeBtn = within(screen.getByRole('dialog', { name: 'Site menu' })).getByRole('button', { name: 'Close menu' });

    await user.click(closeBtn);

    expect(screen.queryByRole('dialog', { name: 'Site menu' })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(toggle);
  });

  it('clicking a nav link inside the panel closes the menu', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const dialog = screen.getByRole('dialog', { name: 'Site menu' });
    await user.click(within(dialog).getByRole('link', { name: 'Contact' }));

    expect(screen.queryByRole('dialog', { name: 'Site menu' })).not.toBeInTheDocument();
  });

  it('traps Tab focus inside the open panel, wrapping both directions', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const dialog = screen.getByRole('dialog', { name: 'Site menu' });
    const closeBtn = within(dialog).getByRole('button', { name: 'Close menu' });
    const cta = within(dialog).getByRole('link', { name: 'Request Access' });

    expect(document.activeElement).toBe(closeBtn);

    await user.tab({ shift: true });
    expect(document.activeElement).toBe(cta);

    await user.tab();
    expect(document.activeElement).toBe(closeBtn);
  });
});
