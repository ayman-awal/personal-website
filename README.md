# Ayman Awal — Personal Website

A personalized version of [Brittany Chiang's v4 portfolio](https://github.com/bchiang7/v4), using her original Gatsby components, styling, layout, and animations. Her MIT license is preserved in `LICENSE`, and visible design/code attribution links to her website in the footer.

## Run locally

Use Node.js 22 and npm:

```sh
npm ci
npm run dev
```

Open `http://localhost:8000`.

The npm scripts invoke the project's installed Gatsby CLI directly; a global Gatsby installation is not required.

```sh
npm run build    # Generate the production site in public/
npm run preview  # Serve the production build on port 9000
npm run clean    # Clear generated Gatsby files
npm run lint     # Lint JavaScript source, Gatsby configuration, and tests
npm test         # Check project links and employer grouping
```

If an interrupted installation leaves Sharp's native image module unavailable, repair it with `npm rebuild sharp` and rerun the build.

## Add your content

- `src/config.js`: name, headline, introduction, biography, technologies, contact paragraphs, metadata description, email, and social links.
- `content/jobs/`: experience entries. Each folder contains Markdown with role, company, dates, and bullet points.
- `content/featured/`: independently designed, built, and deployed personal projects. Only SignalOps is featured at present. SVG illustrations and raster screenshots are supported.
- `content/projects/`: the other-project cards and archive rows. `projectType` distinguishes `personal` from `professional`, `company` provides organization attribution, and `showInProjects` controls grid visibility.
- `content/posts/`: project stories rendered with the original post template.
- `src/images/me.png`: portrait placeholder.
- `src/images/logo.png` and `src/components/icons/{logo,loader}.js`: personalized A monogram.
- `static/resume.txt`: text résumé built from the supplied education, experience, projects, and contact details, linked from the navigation and mobile menu.
- `static/og.png`: personalized social-sharing image.

The portfolio uses Ayman's supplied biography, education, experience, project descriptions, and contact details. SignalOps is the sole featured personal project; its description, technology stack, artwork, and backend/frontend repository links are retained. Other Noteworthy Projects contains five professional projects attributed to Genusys Inc. and the Personal Portfolio Website adaptation. The portfolio repository link is verified public.

### Add a future featured project

Add a folder under `content/featured/` containing an `index.md` and a cover image. Set `projectType: "personal"`, `order`, `title`, `category`, `cover`, and `tech`; add only genuinely available links. The featured query accepts personal projects only. Add a corresponding `content/projects/` entry with `showInProjects: false` if it should also appear in the archive. No component changes or placeholder cards are needed.

### Professional projects and case studies

Professional entries use `projectType: "professional"` and `company: "Genusys Inc."`. Their source-code links are deliberately empty, and the shared link helper also suppresses repository links for professional projects in both the cards and the archive. Cards without links render plain project titles, not empty anchors.

The optional `caseStudy` frontmatter field is empty by default. Set it to a real internal route, such as an approved existing project-story URL, only when ready to link an engineering case study. Set `external` only for a genuine public site. Existing story pages remain available, but the professional cards and archive do not link to them by default. No employer source code, private repository links, internal endpoints, or customer data are added.

The latest experience wording is preserved verbatim in `content/jobs/` and the résumé's experience section. Experience has one tab per employer; the Genusys tab shows both roles, each with its own title, dates, location, and bullets, newest first. To add a role, create another Markdown entry using the same `company` value and employer `tabLabel`, with its own start `date`, `range`, and responsibilities. Gatsby orders roles by date, and the component groups them automatically. The supplied résumé list has **10 bullets (4 + 5 + 1)** even though the earlier request refers to 11; no missing contribution has been invented.

Project order is controlled by the `order` frontmatter field. Project creation/publication dates were not supplied: no dates are invented, story pages omit undated timestamps, and the archive uses an em dash for an unknown year. Job entries retain the supplied date ranges and locations. The diagrams are conceptual system overviews based on the supplied descriptions, not product screenshots.

The portrait is still a monogram placeholder. Set your real site domain before publishing, as described below.

## Deployment

Build command: `npm run build`. Output directory: `public`.

Set `GATSBY_SITE_URL` to your real domain in your host's build environment. It currently defaults to `https://example.com`, which is used in metadata, robots.txt, and sitemap output until replaced:

```sh
GATSBY_SITE_URL=https://your-domain.example npm run build
```

No analytics ID, site-verification token, service worker, or other personal account configuration from the original owner is active.

## Upstream and changes

Original repository: [bchiang7/v4](https://github.com/bchiang7/v4), snapshot `539cef0bf60cad438499a69d76dba2c27cc16c9a`. The original README is retained as `UPSTREAM_README.md`; see `UPSTREAM.md` for import details and compatibility changes.

This is the original Gatsby implementation, personalized for Ayman. It replaces the earlier Astro recreation. That earlier source is preserved locally in `.backups/astro-portfolio-before-gatsby.tar.gz` (ignored by Git). Extract it into a separate folder to review or restore it without overwriting the Gatsby project.
