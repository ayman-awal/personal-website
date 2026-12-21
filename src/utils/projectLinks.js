// Only explicitly supplied, usable URLs become links. Professional source stays private.
const usableHref = value => {
  if (typeof value !== 'string') {
    return null;
  }
  const href = value.trim();
  if (!href || href === '#' || href.startsWith('//')) {
    return null;
  }
  if (href.startsWith('/')) {
    return href;
  }

  try {
    const url = new URL(href);
    if (!['http:', 'https:'].includes(url.protocol)) {
      return null;
    }
    if (url.hostname === 'example.com' || url.hostname.endsWith('.example')) {
      return null;
    }
    return href;
  } catch {
    return null;
  }
};

const getProjectLinks = project => {
  const professional = project.projectType === 'professional';
  const github = professional ? null : usableHref(project.github);
  const frontend = professional ? null : usableHref(project.frontend);
  const external = usableHref(project.external);
  const caseStudy = usableHref(project.caseStudy);

  return {
    github,
    frontend,
    external,
    caseStudy,
    primary: caseStudy || external || github || frontend,
  };
};

module.exports = { getProjectLinks };
