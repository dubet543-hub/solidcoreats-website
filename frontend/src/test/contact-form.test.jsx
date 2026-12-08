import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from '../components/ContactForm.jsx';
import { SUPPORT_EMAIL, CONTACT_PHONE_DISPLAY } from '../constants.js';

/**
 * Covers Module 04 §16 "lead form validation" and "lead form
 * submission using mocked network requests". No test here ever
 * calls the real /api/leads endpoint — global.fetch is replaced per
 * test, so nothing leaves the test process. This is the enforcement
 * mechanism for "no real production submissions are permitted".
 */
afterEach(() => {
  vi.restoreAllMocks();
});

describe('ContactForm', () => {
  it('does not submit (no fetch call) when required fields are empty', async () => {
    const fetchSpy = vi.fn();
    global.fetch = fetchSpy;
    const user = userEvent.setup();

    render(<ContactForm />);
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits the existing field set to the existing endpoint and shows the real success message on success', async () => {
    const responseBody = { message: 'Enquiry received. The SOLIDCORE team will reach out shortly.' };
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => responseBody,
    });
    global.fetch = fetchSpy;
    const user = userEvent.setup();

    render(<ContactForm />);
    await user.type(screen.getByPlaceholderText('Your full name'), 'Test Athlete');
    await user.type(screen.getByPlaceholderText('you@example.com'), 'athlete@example.com');
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    await waitFor(() => expect(screen.getByText(responseBody.message)).toBeInTheDocument());

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toMatch(/\/api\/leads$/);
    expect(options.method).toBe('POST');
    const sentBody = JSON.parse(options.body);
    expect(sentBody).toMatchObject({ name: 'Test Athlete', email: 'athlete@example.com', role: 'Athlete' });
  });

  it('shows the real offline fallback message (pointing at support email/phone) when the network call fails', async () => {
    global.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    const user = userEvent.setup();

    render(<ContactForm />);
    await user.type(screen.getByPlaceholderText('Your full name'), 'Test Athlete');
    await user.type(screen.getByPlaceholderText('you@example.com'), 'athlete@example.com');
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    // The support email/phone each appear twice on screen (the error
    // message and the form's own "or email ..." footer), so match the
    // unique error copy itself rather than risk an ambiguous getByText.
    await waitFor(() =>
      expect(screen.getByText(/We couldn't submit the form just now/)).toBeInTheDocument()
    );
    const errorMessage = screen.getByText(/We couldn't submit the form just now/);
    expect(errorMessage.textContent).toContain(SUPPORT_EMAIL);
    expect(errorMessage.textContent).toContain(CONTACT_PHONE_DISPLAY);
  });
});
