import test from 'node:test';
import assert from 'node:assert/strict';
import { STUDIO_PROJECTS } from '../data/studioData';
import {
  buildMailtoHref,
  filterProjects,
  formatInquiryBrief,
  isValidEmail,
  mapServiceToInquiryOption,
  shouldUseLightweight3D,
  validateInquiry,
} from './studioLogic';

test('filterProjects preserves exact 5 built + 3 concept project counts', () => {
  const all = filterProjects(STUDIO_PROJECTS, 'all');
  const built = filterProjects(STUDIO_PROJECTS, 'built');
  const concept = filterProjects(STUDIO_PROJECTS, 'concept');

  assert.equal(all.counts.all, 8);
  assert.equal(all.counts.built, 5);
  assert.equal(all.counts.concept, 3);
  assert.equal(all.items.length, 8);
  assert.equal(built.items.length, 5);
  assert.equal(concept.items.length, 3);
  assert.ok(built.items.every((item) => item.kind === 'built'));
  assert.ok(concept.items.every((item) => item.kind === 'concept'));
});

test('validateInquiry catches missing fields and invalid email', () => {
  const invalid = validateInquiry({
    clientName: 'A',
    email: 'not-an-email',
    service: 'AI Agent Development',
    budget: '',
    description: 'Too short',
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.clientName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.budget);
  assert.ok(invalid.errors.description);

  const valid = validateInquiry({
    clientName: 'Arjun Kumar',
    email: 'arjun@example.com',
    service: 'AI Automation',
    budget: '$500 – $1,500',
    description: 'Looking to automate Gmail triage and invoice summaries via n8n.',
  });

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('isValidEmail validates common patterns cleanly', () => {
  assert.equal(isValidEmail('kaviyaravi2503@gmail.com'), true);
  assert.equal(isValidEmail('bad@email'), false);
  assert.equal(isValidEmail(''), false);
});

test('buildMailtoHref and formatInquiryBrief construct proper encoded email draft', () => {
  const form = {
    clientName: 'Meera Nair',
    email: 'meera@studio.in',
    service: 'Website Development' as const,
    budget: '$1,500 – $3,500',
    description: 'Need a responsive portfolio and service website with 3D accents.',
  };

  const brief = formatInquiryBrief(form);
  assert.ok(brief.includes('Meera Nair'));
  assert.ok(brief.includes('Website Development'));

  const href = buildMailtoHref(form, 'kaviyaravi2503@gmail.com');
  assert.ok(href.startsWith('mailto:kaviyaravi2503@gmail.com?subject='));
  assert.ok(href.includes('Website%20Development'));
});

test('mapServiceToInquiryOption maps service card IDs accurately', () => {
  assert.equal(
    mapServiceToInquiryOption('ai-agent-development'),
    'AI Agent Development',
  );
  assert.equal(
    mapServiceToInquiryOption('ai-workflow-automation'),
    'AI Automation',
  );
  assert.equal(
    mapServiceToInquiryOption('website-development'),
    'Website Development',
  );
  assert.equal(
    mapServiceToInquiryOption('ai-powered-applications'),
    'AI Application',
  );
  assert.equal(mapServiceToInquiryOption('unknown'), 'Other');
});

test('shouldUseLightweight3D enables fallback when WebGL is missing, reduced motion is on, or user toggles it', () => {
  assert.equal(
    shouldUseLightweight3D({
      webglSupported: true,
      prefersReducedMotion: false,
      manualLightweight: false,
    }),
    false,
  );
  assert.equal(
    shouldUseLightweight3D({
      webglSupported: false,
      prefersReducedMotion: false,
      manualLightweight: false,
    }),
    true,
  );
  assert.equal(
    shouldUseLightweight3D({
      webglSupported: true,
      prefersReducedMotion: true,
      manualLightweight: false,
    }),
    true,
  );
  assert.equal(
    shouldUseLightweight3D({
      webglSupported: true,
      prefersReducedMotion: false,
      manualLightweight: true,
    }),
    true,
  );
});
