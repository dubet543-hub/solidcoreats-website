import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

/**
 * Module 07 regression coverage — the existing homepage sections
 * (Mission, Flagship App, Platform Capabilities bento, Value
 * Proposition, Plans, App Download, Promoter, Contact header) must
 * preserve every word, link, image, anchor id and heading level of
 * the pre-Module-07 markup; only presentation and layout changed.
 * See that module's report for the full checklist this file is
 * asserting against.
 */

function sectionById(container, id) {
  return container.querySelector(`#${id}`);
}

describe('sections — homepage sequence preserved (Module 07)', () => {
  it('renders every section in the original order between hero and footer', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const main = container.querySelector('main');
    const ids = Array.from(main.querySelectorAll('section'))
      .map((s) => s.id)
      .filter(Boolean);
    expect(ids).toEqual(['ams', 'intelligence', 'hub', 'plans', 'app', 'promoter', 'contact']);
  });

  it('keeps the hero as the first element in main, before the Mission statement', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const main = container.querySelector('main');
    const hero = main.querySelector('.pos-hero');
    const mission = main.querySelector('.pos-mission-statement');
    expect(hero).toBeTruthy();
    expect(mission).toBeTruthy();
    expect(hero.compareDocumentPosition(mission) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe('sections — Mission (Module 07)', () => {
  it('preserves the mission statement verbatim, including the emphasized phrase', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(
      screen.getByText(/We combine/, { selector: 'p' })
    ).toHaveTextContent(
      'We combine evidence based physical preparation, workload management and injury risk mitigation to help athletes achieve peak athletic output and long-term durability — through athlete education.'
    );
    expect(screen.getByText('evidence based physical preparation').tagName).toBe('MARK');
  });

  it('renders all three pillars as h2 headings with unchanged copy', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    for (const [title, desc] of [
      ['Science Backed Training', 'Tailored protocols for sports performance, grounded in evidence based physical preparation.'],
      ['Injury Prevention', 'Proactive load management to eliminate preventable fatigue and overuse injuries.'],
      ['Real-Time Analytics', 'Instant insight into athlete readiness and recovery status.'],
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
      expect(screen.getByText(desc)).toBeInTheDocument();
    }
  });
});

describe('sections — Flagship App / #ams (Module 07)', () => {
  it('preserves the section intro copy and the ecosystem items with their headings', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const ams = within(sectionById(container, 'ams'));

    expect(
      ams.getByText(
        /SOLIDCORE ATS™: an integrated performance analytics platform, enabling athletes to monitor themselves using real-time data everyday\./
      )
    ).toBeInTheDocument();

    for (const [title, desc] of [
      ['Athlete App (Mobile)', 'Daily self-reporting built for athletes — logs sessions, wellness and readiness in seconds.'],
      ['Admin Dashboard (Web)', 'For Promoter Only.'],
      ['Data Integration & Export', 'Instant PDF/CSV exports for team management, medical staff, and head coaches.'],
    ]) {
      expect(ams.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
      expect(ams.getByText(desc)).toBeInTheDocument();
    }
  });

  it('still renders the Mobile/Admin DualInterface tab switcher with working ARIA state', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const ams = within(sectionById(container, 'ams'));
    const mobileTab = ams.getByRole('tab', { name: 'Mobile' });
    const adminTab = ams.getByRole('tab', { name: 'Admin' });
    expect(mobileTab).toHaveAttribute('aria-selected', 'true');
    expect(adminTab).toHaveAttribute('aria-selected', 'false');
  });
});

describe('sections — Platform Capabilities bento / #intelligence (Module 07)', () => {
  it('renders the section heading and all seven capability titles with unchanged copy', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const intel = within(sectionById(container, 'intelligence'));
    expect(
      intel.getByRole('heading', { level: 2, name: 'Performance intelligence, not guesswork' })
    ).toBeInTheDocument();

    for (const [title, desc] of [
      ['Daily Workload & ACWR Tracking', 'Automatically monitors daily session RPE, duration, and Acute:Chronic Workload Ratios to mitigate overuse injury risks.'],
      ['Comprehensive Wellness Audits', 'Tracks sleep quality, fatigue, muscle soreness, stress levels, and readiness via intuitive daily check-ins.'],
      ['Skill-Specific Load Monitoring', 'Tracks cricket-specific metrics — bowling, batting and fielding duration — separately from general strength and conditioning.'],
      ['Data-Driven Load Adjustments', 'Enables coaches and physiotherapists to adapt training volumes dynamically based on objective athlete feedback.'],
      ['Cross-Platform Accessibility', 'Seamlessly integrated across iOS and Android platforms for real-time user experience.'],
      ['Separation of Skill vs. Physical Fatigue', 'Captures daily athlete input across training and skill sessions to calculate total workload while segregating physical conditioning from technical practice loads.'],
      ['Data-Driven Accountability', 'Resolves debate between coaches and support staff by identifying injury root causes on the dashboard and pinpointing whether overreaching occurred in physical training or technical skill volume.'],
    ]) {
      expect(intel.getByText(title)).toBeInTheDocument();
      expect(intel.getByText(desc)).toBeInTheDocument();
    }
  });

  it('puts the three screenshot-paired capabilities in bento cards (h3) in source order, lead card first', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const bento = container.querySelector('.pos-capabilities-bento');
    expect(bento).toBeTruthy();
    const cardHeadings = Array.from(bento.querySelectorAll('h3')).map((h) => h.textContent);
    expect(cardHeadings).toEqual([
      'Daily Workload & ACWR Tracking',
      'Comprehensive Wellness Audits',
      'Skill-Specific Load Monitoring',
    ]);

    const leadCard = bento.querySelector('.pos-cap-card--lead');
    expect(leadCard).toHaveTextContent('Daily Workload & ACWR Tracking');
    expect(bento.querySelectorAll('.pos-cap-card--wide')).toHaveLength(2);
  });

  it('renders the remaining four capabilities as secondary minis (h4) in source order', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const minis = container.querySelector('.pos-cap-minis');
    expect(minis).toBeTruthy();
    const miniHeadings = Array.from(minis.querySelectorAll('h4')).map((h) => h.textContent);
    expect(miniHeadings).toEqual([
      'Data-Driven Load Adjustments',
      'Cross-Platform Accessibility',
      'Separation of Skill vs. Physical Fatigue',
      'Data-Driven Accountability',
    ]);
  });

  it('renders all capability screenshots with their original alt text', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const intel = within(sectionById(container, 'intelligence'));
    expect(intel.getByAltText(/ACWR trend chart/)).toHaveAttribute('src', expect.stringContaining('acwr-trend'));
    expect(intel.getByAltText(/Sleep summary/)).toHaveAttribute('src', expect.stringContaining('sleep-detail'));
    expect(intel.getByAltText(/Training Workload and Skill Workload/)).toHaveAttribute(
      'src',
      expect.stringContaining('training-skill-workload')
    );
  });
});

describe('sections — Value Proposition / #hub (Module 07)', () => {
  it('preserves both value cards verbatim', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const hub = within(sectionById(container, 'hub'));
    expect(hub.getByRole('heading', { level: 2, name: 'What it changes on the ground' })).toBeInTheDocument();
    for (const [title, desc] of [
      ['Reduced Time-Loss Injuries', 'Proactive load adjustments lower muscle strain and stress fracture risks.'],
      ['Data-Backed Performance Peak', 'Timely tapering and volume management for match days and competitions.'],
    ]) {
      expect(hub.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
      expect(hub.getByText(desc)).toBeInTheDocument();
    }
  });
});

describe('sections — Plans / #plans (Module 07)', () => {
  it('still renders the pricing tabs with working ARIA state and unchanged plan copy', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const plans = within(sectionById(container, 'plans'));
    expect(plans.getByRole('heading', { level: 2, name: 'Choose your subscription' })).toBeInTheDocument();

    const athleteTab = plans.getByRole('tab', { name: /Athlete Optimisation/ });
    const bioLabTab = plans.getByRole('tab', { name: /Solidcore Bio-Lab/ });
    expect(athleteTab).toHaveAttribute('aria-selected', 'true');
    expect(bioLabTab).toHaveAttribute('aria-selected', 'false');

    expect(plans.getAllByText('₹20,000').length).toBeGreaterThanOrEqual(1);
    expect(plans.getByRole('link', { name: 'Enquire about this subscription' })).toHaveAttribute('href', '#contact');
  });
});

describe('sections — App Download / #app (Module 07)', () => {
  it('preserves the CTA copy and both store links with their destinations and labels', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const app = within(sectionById(container, 'app'));
    expect(
      app.getByRole('heading', { level: 2, name: /Solidcore ATS™ is live on iOS and Android/ })
    ).toBeInTheDocument();
    expect(
      app.getByText(
        /Athletes log sessions and wellness in seconds, and staff see it instantly\. Get it now on the App Store and Google Play\./
      )
    ).toBeInTheDocument();

    const appleLink = app.getByRole('link', { name: 'Download Solidcore ATS on the App Store' });
    expect(appleLink).toHaveAttribute('href', 'https://apps.apple.com/in/app/solidcore-ams/id6793623050');
    expect(appleLink).toHaveAttribute('target', '_blank');
    expect(appleLink).toHaveAttribute('rel', 'noreferrer');

    const playLink = app.getByRole('link', { name: 'Get Solidcore ATS on Google Play' });
    expect(playLink).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.solidcore.ams');
    expect(playLink).toHaveAttribute('target', '_blank');
    expect(playLink).toHaveAttribute('rel', 'noreferrer');
  });
});

describe('sections — Promoter / #promoter (Module 07)', () => {
  it('preserves the promoter photo, identity, facts and all three bio paragraphs verbatim', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const promoter = within(sectionById(container, 'promoter'));

    expect(promoter.getByRole('heading', { level: 2, name: 'Built by a practitioner' })).toBeInTheDocument();

    const photo = promoter.getByAltText('Dr. Vinay Manwatkar');
    expect(photo).toHaveAttribute('src', expect.stringContaining('vinay-manwatkar.jpg'));

    expect(promoter.getByRole('heading', { level: 3, name: 'Dr. Vinay Manwatkar (PT)' })).toBeInTheDocument();
    expect(promoter.getByText('Founder & Product Architect')).toBeInTheDocument();
    expect(promoter.getByText(/years in athlete workload & wellness monitoring/)).toBeInTheDocument();
    expect(promoter.getAllByText(/field research with fast bowlers/).length).toBeGreaterThanOrEqual(2);

    expect(
      promoter.getByText(/Dr\. Vinay Manwatkar brings over a decade of expertise in athlete workload and wellness monitoring\./)
    ).toBeInTheDocument();
    expect(
      promoter.getByText(/Driven by a firm belief in empowering athletes through education/)
    ).toBeInTheDocument();
    expect(
      promoter.getByText(/At SOLIDCORE ATS™ he spearheads vision, product innovation and operations/)
    ).toBeInTheDocument();
  });

  it('preserves the team credit for Tushar Dube with all five tags', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const promoter = within(sectionById(container, 'promoter'));
    expect(promoter.getByRole('heading', { level: 4, name: 'Tushar Dube' })).toBeInTheDocument();
    expect(promoter.getByText('Chief Technical Officer')).toBeInTheDocument();
    for (const tag of ['Web Development', 'App Development', 'Digital Marketing', 'Sales', 'Ads Strategy']) {
      expect(promoter.getByText(tag)).toBeInTheDocument();
    }
  });
});

describe('sections — Contact header / #contact (Module 07)', () => {
  it('preserves the intro copy and both direct-reach links, and still renders the lead form untouched', () => {
    const { container } = render(<MemoryRouter><App /></MemoryRouter>);
    const contact = within(sectionById(container, 'contact'));

    expect(
      contact.getByRole('heading', { level: 2, name: 'Power your training with SOLIDCORE' })
    ).toBeInTheDocument();
    expect(
      contact.getByText("Tell us about your squad and we'll get you set up — or reach us directly.")
    ).toBeInTheDocument();

    const reach = within(container.querySelector('.pos-reach'));
    const emailLink = reach.getByRole('link', { name: /support@solidcoreats\.com/ });
    expect(emailLink).toHaveAttribute('href', 'mailto:support@solidcoreats.com');
    const phoneLink = reach.getByRole('link', { name: /\+91 73856 75284/ });
    expect(phoneLink).toHaveAttribute('href', 'tel:+917385675284');

    // The lead form itself is out of Module 07's scope — confirm it
    // still renders in the same section, unmodified.
    expect(contact.getByRole('textbox', { name: /Name/ })).toBeInTheDocument();
    expect(contact.getByRole('textbox', { name: /Email/ })).toBeInTheDocument();
    expect(contact.getByRole('button', { name: 'Submit Enquiry' })).toBeInTheDocument();
  });
});
