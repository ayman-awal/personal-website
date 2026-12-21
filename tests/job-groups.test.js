const assert = require('node:assert/strict');
const test = require('node:test');
const { groupJobsByCompany } = require('../src/utils/groupJobsByCompany');

const role = (id, company, tabLabel) => ({
  node: { id, frontmatter: { company, tabLabel }, html: `<ul><li>${id}</li></ul>` },
});

test('employer groups retain newest-first roles even when other employers occur between them', () => {
  const jobs = [
    role('coop', 'Genusys Inc.', 'Genusys'),
    role('teaching', 'Penn State College of Engineering', 'Penn State'),
    role('engineer', 'Genusys Inc.', 'Genusys'),
  ];
  const groups = groupJobsByCompany(jobs);
  assert.deepEqual(
    groups.map(group => group.tabLabel),
    ['Genusys', 'Penn State'],
  );
  assert.deepEqual(groups[0].roles, [jobs[0].node, jobs[2].node]);
  assert.deepEqual(groups[1].roles, [jobs[1].node]);
  assert.equal(jobs.length, 3);
});

test('future roles join the existing employer without changing or dropping role content', () => {
  const jobs = [
    role('future', 'Genusys Inc.', 'Genusys'),
    role('coop', 'Genusys Inc.', 'Genusys'),
    role('engineer', 'Genusys Inc.', 'Genusys'),
  ];
  const groups = groupJobsByCompany(jobs);
  assert.equal(groups.length, 1);
  assert.deepEqual(
    groups[0].roles,
    jobs.map(({ node }) => node),
  );
});

test('empty collections and employers without a short label are supported', () => {
  assert.deepEqual(groupJobsByCompany([]), []);
  assert.equal(groupJobsByCompany([role('first', 'New Employer')])[0].tabLabel, 'New Employer');
});
