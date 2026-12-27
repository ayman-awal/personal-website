import { css } from 'styled-components';
import { colors } from '@config';

const variables = css`
  :root {
    color-scheme: dark;
    --background: ${colors.navy};
    --surface: ${colors.surface};
    --surface-muted: ${colors.darkNavy};
    --border: ${colors.border};
    --heading: ${colors.heading};
    --text: ${colors.text};
    --text-muted: ${colors.muted};
    --accent: ${colors.green};
    --accent-hover: ${colors.accentHover};
    --accent-soft: ${colors.accentTint};
    --on-accent: ${colors.onAccent};
    --header-background: ${colors.header};
    --section-tint: ${colors.sectionTint};
    --section-tint-light: ${colors.sectionTintLight};
    --contact-background: ${colors.contactBackground};
    --contact-text: ${colors.contactText};

    /* Keep the upstream components on one shared palette while retaining their layout. */
    --dark-navy: var(--surface-muted);
    --navy: var(--background);
    --light-navy: var(--surface);
    --lightest-navy: var(--border);
    --navy-shadow: ${colors.shadow};
    --dark-slate: var(--text-muted);
    --slate: var(--text);
    --light-slate: var(--text-muted);
    --lightest-slate: var(--heading);
    --white: var(--heading);
    --green: var(--accent);
    --green-tint: var(--accent-soft);
    --pink: #d3b5cc;
    --blue: var(--accent);

    --font-sans: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
    --font-display: var(--font-sans);
    --font-mono: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;

    --fz-xxs: 13px;
    --fz-xs: 14px;
    --fz-sm: 14px;
    --fz-md: 16px;
    --fz-lg: 18px;
    --fz-xl: 20px;
    --fz-xxl: 22px;
    --fz-heading: 38px;

    --border-radius: 8px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 48px;
    --tab-width: 128px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
