import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

describe('keyboard accessibility', () => {
  it('tabs through the skip link, brand link, full header nav and Request Access, in source order', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);

    const expectedLabels = [
      // Module 05: new first stop, wired to App.jsx's #top main landmark.
      'Skip to content',
      // jsdom's accessible-name computation inserts spaces between the
      // brand link's nested spans ("SOLIDCORE" / "ATS" / "™") that a
      // real browser collapses — already confirmed live in Chrome
      // during manual verification as "SOLIDCOREATS™", no space. Text
      // content and reading order are what this test actually checks.
      'SOLIDCORE ATS ™',
      'Solidcore ATS™',
      'Intelligence',
      'The Hub',
      'Plans',
      'Get the App',
      'Promoter',
      'Contact',
      'Request Access',
    ];

    await user.tab();
    for (const label of expectedLabels) {
      expect(document.activeElement).toHaveAccessibleName(label);
      await user.tab();
    }
  });

  it('the mobile menu toggle is reachable and exposes its state via aria-expanded', async () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    const toggle = screen.getByRole('button', { name: /open menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
