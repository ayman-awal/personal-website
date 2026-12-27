# Upstream provenance

- Author: Brittany Chiang
- Project: https://github.com/bchiang7/v4
- Website: https://brittanychiang.com/
- Snapshot: `539cef0bf60cad438499a69d76dba2c27cc16c9a`
- License: MIT; original copyright and permission text retained verbatim in `LICENSE`.

Imported the original React components, Gatsby pages/templates, styled-components styles, fonts, hooks, icons, and configuration. The implementation is based directly on this upstream source. The original README is retained as `UPSTREAM_README.md`.

Brittany's personal Markdown content, portrait, project screenshots, resume, sharing image, Google Analytics ID, and Google verification token have been replaced or omitted. Original build hooks were not activated in the local Git repository. Git history and remotes were preserved.

Personalization includes Ayman's supplied biography, education, work experience, projects, project stories, and real contact links. SignalOps is the sole featured independent project. Five Genusys Inc. engineering projects and the portfolio adaptation appear in the other-project grid. A rounded lowercase monogram replaces the original hexagon. The About Me portrait is Ayman’s supplied photo, converted to an optimized JPEG with responsive Gatsby image variants. SignalOps retains its original SVG conceptual architecture cover. The text résumé is assembled from the supplied facts. Visible attribution links to Brittany's website.

Compatibility changes:

- Gatsby 3 → Gatsby 5; React 17 → React 18; corresponding Gatsby plugins updated for Node.js 22.
- GraphQL sorting/aggregation queries use Gatsby 5 nested inputs.
- Router hook uses Gatsby's React 18-compatible reach-router fork.
- Optional mobile-store link fields have explicit schema declarations for the archive.
- Unused Netlify, Google Analytics, and offline plugins removed; no personal account integrations or service worker are active.
- npm scripts and lockfile replace the old Yarn setup; Husky installation is disabled so importing the source does not change Git hooks.
- `.npmrc` uses `legacy-peer-deps=true`, following Gatsby's migration guidance for npm and older community plugins; the resulting dependency set is validated with a production build.
- Ajv 8 is explicitly included as a development dependency so Webpack's validator resolves the version required by `ajv-keywords` 5.
- The smaller-project grid has an explicit full width so shorter placeholder descriptions retain the original three-column desktop layout.
- Longer personal copy has a flexible-height introduction, and the twelve supplied technologies wrap within the biography grid.
- The featured component supports SVG diagrams as well as Gatsby-processed raster images, project context labels, and separate backend/frontend repository links.
- Project collections use explicit ordering; optional dates are omitted rather than invented. Experience tabs group roles by employer, with short labels and roles in reverse chronological order.
- Project metadata distinguishes personal and professional work. A shared helper suppresses professional repository links and supports optional future case-study links without creating placeholder anchors.

The section order and layout, featured project composition, archive, project grid, and responsive navigation are retained. A restrained charcoal theme uses warm off-white headings, readable gray body text, and one muted steel-blue accent. Clear sans-serif headings, a rounded lowercase monogram, quiet bordered cards, and simpler navigation distinguish the visual design. The grouped technical toolkit, scrolling geometric layers, and angled section bands add further personalization. Background layers and section bands use subtle flat charcoal tones. The angled-band idea is inspired by Jason Chhay's public portfolio; no assets or source code from that site are included. Contact renders without scroll-reveal so its content stays visible. Other existing reveal animations are retained, and the background respects reduced-motion preferences. The reading typography uses a native sans-serif stack, brighter 18px body text, stronger headings, and roomier bullets. The original license and visible attribution remain intact.
