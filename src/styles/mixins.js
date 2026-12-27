import { css } from 'styled-components';

const button = css`
  color: var(--on-accent);
  background-color: var(--accent);
  border: 1px solid var(--green);
  border-radius: 8px;
  font-size: var(--fz-md);
  font-family: var(--font-sans);
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  padding: 1.25rem 1.75rem;
  transition: var(--transition);

  &:hover,
  &:focus-visible {
    color: var(--on-accent);
    background-color: var(--accent-hover);
    border-color: var(--accent-hover);
    box-shadow: 0 8px 18px -8px var(--navy-shadow);
    @media (prefers-reduced-motion: no-preference) {
      transform: translateY(-2px);
    }
  }
  &:after {
    display: none !important;
  }
`;

const mixins = {
  flexCenter: css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  flexBetween: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,

  link: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--green);
      outline: 0;
    }
  `,

  inlineLink: css`
    display: inline-block;
    position: relative;
    color: var(--green);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--green);
      outline: 0;
      &:after {
        width: 100%;
      }
      & > * {
        color: var(--green) !important;
        transition: var(--transition);
      }
    }
    &:after {
      content: '';
      display: block;
      width: 0;
      height: 1px;
      position: relative;
      bottom: 0.37em;
      background-color: var(--green);
      opacity: 0.5;
      @media (prefers-reduced-motion: no-preference) {
        transition: var(--transition);
      }
    }
  `,

  button,

  smallButton: css`
    ${button};
    color: var(--green);
    background-color: transparent;
    border: 1px solid var(--green);
    border-radius: 8px;
    padding: 0.75rem 1rem;
    font-size: var(--fz-xs);
    font-family: var(--font-sans);
    line-height: 1;
    text-decoration: none;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--accent);
      background-color: var(--accent-soft);
    }
    &:after {
      display: none !important;
    }
  `,

  bigButton: css`
    ${button};
    padding: 1.25rem 1.75rem;
    font-size: var(--fz-md);
    font-family: var(--font-sans);
    line-height: 1;
    text-decoration: none;
    transition: var(--transition);

    &:after {
      display: none !important;
    }
  `,

  boxShadow: css`
    box-shadow: 0 8px 24px -12px var(--navy-shadow);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      box-shadow: 0 14px 32px -14px var(--navy-shadow);
    }
  `,

  fancyList: css`
    padding: 0;
    margin: 0;
    list-style: none;
    font-size: var(--fz-lg);
    li {
      position: relative;
      padding-left: 30px;
      margin-bottom: 10px;
      &:before {
        content: '–';
        position: absolute;
        left: 0;
        color: var(--green);
      }
    }
  `,

  resetList: css`
    list-style: none;
    padding: 0;
    margin: 0;
  `,
};

export default mixins;
