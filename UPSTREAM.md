# Upstream provenance

- Author: Brittany Chiang
- Project: https://github.com/bchiang7/v4
- Website: https://brittanychiang.com/
- Snapshot: `539cef0bf60cad438499a69d76dba2c27cc16c9a`
- License: MIT; original copyright and permission text retained verbatim in `LICENSE`.

Imported the original React components, Gatsby pages/templates, styled-components styles, fonts, hooks, icons, and configuration. The implementation is based directly on this upstream source. The original README is retained as `UPSTREAM_README.md`.

Brittany's personal Markdown content, portrait, project screenshots, resume, sharing image, Google Analytics ID, and Google verification token have been replaced or omitted. Original build hooks were not activated in the local Git repository. Git history and remotes were preserved.

Personalization includes Ayman's name, an A monogram in the original hexagon, a monogram portrait placeholder, original sample project artwork from the earlier local portfolio, sample experience/project Markdown, a resume template, and visible credit linking to Brittany's website.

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

The original layout, navy/mint palette, typography, section components, featured project composition, archive, project grid, responsive navigation, and animations are retained.
