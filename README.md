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
```

If an interrupted installation leaves Sharp's native image module unavailable, repair it with `npm rebuild sharp` and rerun the build.

## Add your content

- `src/config.js`: name, introduction, biography paragraphs, toolkit, contact text, email, and social links.
- `content/jobs/`: experience entries. Each folder contains Markdown with role, company, dates, and bullet points.
- `content/featured/`: featured project Markdown and cover images.
- `content/projects/`: smaller projects and archive rows. `showInProjects` controls grid visibility.
- `content/posts/`: sample project stories rendered with the original post template.
- `src/images/me.png`: portrait placeholder.
- `src/images/logo.png` and `src/components/icons/{logo,loader}.js`: personalized A monogram.
- `static/resume.txt`: placeholder resume, linked from the navigation and mobile menu.
- `static/og.png`: personalized social-sharing image.

The name is real; biography, skills, experience, projects, project dates, resume, and contact information are **illustrative placeholders**. The email is `hello@example.com`, and social links currently lead to the platforms' homepages. Replace these before publishing. Every sample project links to its own local sample case study; none links to Brittany's projects or implies that her work is yours.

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
