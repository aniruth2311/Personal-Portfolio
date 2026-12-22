import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDirectContactMailto,
  buildProjectDemoMailto,
  countUniqueTechnologies,
  createProjectInquiryPrefill,
  filterSkillCategories,
  hasValidationErrors,
  validateContactForm,
} from './portfolioLogic';
import { SKILL_CATEGORIES } from '../data/portfolioData';

test('validateContactForm catches missing and invalid inputs', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });

  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);
});

test('validateContactForm accepts valid contact payload', () => {
  const errors = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    subject: 'Full Stack Opportunity',
    message: 'Hello Aniruth, I would like to discuss a project collaboration.',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('buildProjectDemoMailto encodes recipient and project title cleanly', () => {
  const href = buildProjectDemoMailto('aniruth2311@gmail.com', 'MediVision-AI');
  assert.ok(href.startsWith('mailto:aniruth2311@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('MediVision-AI')));
});

test('createProjectInquiryPrefill prepares subject and message for a specific project', () => {
  const prefill = createProjectInquiryPrefill('RescueNet');
  assert.equal(prefill.subject, 'Project Details & Demo Request: RescueNet');
  assert.ok(prefill.message.includes('RescueNet'));
  assert.ok(prefill.message.length >= 10);
});

test('buildDirectContactMailto includes sender details and message', () => {
  const href = buildDirectContactMailto('aniruth2311@gmail.com', {
    name: 'Karthik',
    email: 'karthik@domain.com',
    subject: 'Demo Inquiry',
    message: 'Interested in learning more about RescueNet.',
  });
  assert.ok(href.includes('mailto:aniruth2311@gmail.com'));
  assert.ok(href.includes(encodeURIComponent('Demo Inquiry')));
  assert.ok(href.includes(encodeURIComponent('karthik@domain.com')));
});

test('filterSkillCategories filters by category and search query', () => {
  const onlyBackend = filterSkillCategories(SKILL_CATEGORIES, 'backend', '');
  assert.equal(onlyBackend.length, 1);
  assert.equal(onlyBackend[0].id, 'backend');

  const fastApiSearch = filterSkillCategories(SKILL_CATEGORIES, 'all', 'FastAPI');
  assert.equal(fastApiSearch.length, 1);
  assert.deepEqual(fastApiSearch[0].technologies, ['FastAPI']);

  assert.ok(countUniqueTechnologies(SKILL_CATEGORIES) >= 25);
});
