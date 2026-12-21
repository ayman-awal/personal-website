const assert = require('node:assert/strict');
const test = require('node:test');
const { getProjectLinks } = require('../src/utils/projectLinks');

const repositories = {
  github: 'https://github.com/ayman-awal/signalops-backend',
  frontend: 'https://github.com/ayman-awal/signalops-frontend',
};

test('professional projects never expose source links, even if repository fields are populated', () => {
  const links = getProjectLinks({ projectType: 'professional', ...repositories });
  assert.equal(links.github, null);
  assert.equal(links.frontend, null);
  assert.equal(links.primary, null);
});

test('professional case studies are explicit and do not reveal repository links', () => {
  const links = getProjectLinks({
    projectType: 'professional',
    ...repositories,
    caseStudy: '/engineering/case-study/',
  });
  assert.equal(links.caseStudy, '/engineering/case-study/');
  assert.equal(links.primary, links.caseStudy);
  assert.equal(links.github, null);
  assert.equal(links.frontend, null);
});

test('personal projects retain their independent backend and frontend repositories', () => {
  const links = getProjectLinks({ projectType: 'personal', ...repositories });
  assert.equal(links.github, repositories.github);
  assert.equal(links.frontend, repositories.frontend);
  assert.equal(links.primary, repositories.github);
});

test('missing, placeholder, and unsafe links do not create clickable cards', () => {
  for (const href of [
    '',
    '  ',
    '#',
    '//example.com/project',
    'https://example.com',
    'javascript:void(0)',
  ]) {
    const links = getProjectLinks({ github: href, external: href, caseStudy: href });
    assert.equal(links.primary, null, `Unexpected link for ${href}`);
  }
});

test('a genuine public website remains available for a professional project', () => {
  const links = getProjectLinks({ projectType: 'professional', external: 'https://github.com/' });
  assert.equal(links.external, 'https://github.com/');
  assert.equal(links.primary, links.external);
});
