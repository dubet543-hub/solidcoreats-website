import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

// vite.config.js sets `globals: false` deliberately (no implicit
// global test APIs), so RTL's usual auto-cleanup-via-global-afterEach
// never registers on its own — without this, every render() in a
// file accumulates in the DOM instead of unmounting between tests.
afterEach(() => {
  cleanup();
});

/**
 * jsdom doesn't implement IntersectionObserver or matchMedia, both of
 * which Reveal.jsx/CountUp.jsx use directly. Without these stubs every
 * test touching App.jsx throws at render time — this isn't optional
 * test-plumbing, it's required for Module 04's own regression suite to
 * run at all against the real, unmodified components.
 */
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
global.IntersectionObserver = MockIntersectionObserver;

// jsdom doesn't implement scrollTo either — Legal.jsx calls it on mount.
if (!window.scrollTo || !window.scrollTo.__posStub) {
  const stub = () => {};
  stub.__posStub = true;
  window.scrollTo = stub;
}

if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

/**
 * Default fetch stub — App.jsx calls getFeatures() on mount (the
 * optional /api/features override). Without a stub this is a real
 * network call from inside the test process, which is both slow/
 * flaky and exactly the kind of accidental production traffic the
 * module brief says never to risk. Individual tests override this
 * per-call to assert specific request/response behaviour (see
 * contact-form.test.jsx) — this default just keeps every other test
 * harmless and network-free.
 */
if (!global.fetch || !global.fetch.__posStub) {
  const stub = () => Promise.reject(new Error('network disabled in tests'));
  stub.__posStub = true;
  global.fetch = stub;
}
