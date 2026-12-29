import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INSIGHT_ARTICLES,
  PORTFOLIO_PROJECTS,
} from './data';
import {
  filterInsightsByCategory,
  filterPortfolioProjects,
  findInsightBySlug,
  findProjectBySlug,
  findServiceBySlug,
  getAdjacentProjects,
  getInsightCategories,
  getPortfolioFilterCounts,
} from './portfolio';

test('filterPortfolioProjects returns all or exact division matches', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'all');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const identity = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'brand-identity');
  assert.equal(identity.length, 2);
  assert.ok(identity.every((p) => p.divisionSlug === 'brand-identity'));

  const motion = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'content-motion');
  assert.equal(motion.length, 1);
});

test('getPortfolioFilterCounts matches total project count', () => {
  const counts = getPortfolioFilterCounts(PORTFOLIO_PROJECTS);
  const sum =
    counts['brand-identity'] +
    counts['web-development'] +
    counts['ui-ux-design'] +
    counts['digital-marketing'] +
    counts['content-motion'];
  assert.equal(sum, counts.all);
});

test('all portfolio projects are transparently labelled as Concept Study', () => {
  assert.ok(PORTFOLIO_PROJECTS.every((p) => p.label === 'Concept Study'));
});

test('findProjectBySlug and getAdjacentProjects navigate cleanly', () => {
  const first = PORTFOLIO_PROJECTS[0];
  assert.equal(findProjectBySlug(first.slug)?.title, first.title);
  const adj = getAdjacentProjects(first.slug);
  assert.equal(adj.previous, null);
  assert.equal(adj.next?.slug, PORTFOLIO_PROJECTS[1].slug);
});

test('findServiceBySlug locates all five Arc divisions', () => {
  const slugs = [
    'brand-identity',
    'web-development',
    'ui-ux-design',
    'digital-marketing',
    'content-motion',
  ];
  for (const slug of slugs) {
    assert.ok(findServiceBySlug(slug), `Missing service for slug ${slug}`);
  }
});

test('insight filtering and lookup return expected articles', () => {
  const categories = getInsightCategories(INSIGHT_ARTICLES);
  assert.equal(categories[0], 'All');
  const filtered = filterInsightsByCategory(INSIGHT_ARTICLES, 'Websites');
  assert.ok(filtered.length >= 1);
  assert.ok(findInsightBySlug('website-checklist-for-small-businesses'));
});
