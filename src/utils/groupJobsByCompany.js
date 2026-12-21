// Gatsby supplies roles newest first, so insertion order also orders employers by latest role.
const groupJobsByCompany = jobs => {
  const companies = new Map();

  jobs.forEach(({ node }) => {
    const { company, tabLabel } = node.frontmatter;
    if (!companies.has(company)) {
      companies.set(company, { company, tabLabel: tabLabel || company, roles: [] });
    }
    companies.get(company).roles.push(node);
  });

  return Array.from(companies.values());
};

module.exports = { groupJobsByCompany };
