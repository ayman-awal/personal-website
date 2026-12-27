import React from 'react';
import styled from 'styled-components';
import { email, profile } from '@config';

const StyledContactSection = styled.section`
  max-width: 600px;
  margin: 0 auto 100px;
  text-align: center;
  position: relative;
  isolation: isolate;
  color: var(--contact-text);

  &:before {
    content: '';
    position: absolute;
    z-index: -1;
    top: 0;
    bottom: -40px;
    left: 50%;
    width: 100vw;
    transform: translateX(-50%);
    background: var(--contact-background);
    clip-path: polygon(0 6%, 100% 0, 100% 100%, 0 94%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    margin: 0 auto 50px;
  }

  .overline {
    display: block;
    margin-bottom: 20px;
    color: var(--accent);
    font-family: var(--font-sans);
    font-size: var(--fz-md);
    font-weight: 600;

    &:before {
      bottom: 0;
      font-size: var(--fz-sm);
    }

    &:after {
      display: none;
    }
  }

  .title {
    font-size: clamp(40px, 5vw, 60px);
    font-family: var(--font-display);
    font-weight: 650;
    letter-spacing: -0.025em;
    color: var(--heading);
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }

  .email-address {
    display: block;
    width: fit-content;
    max-width: 100%;
    margin: 20px auto 0;
    color: var(--accent);
    font-family: var(--font-sans);
    font-size: var(--fz-md);
    overflow-wrap: anywhere;
    text-underline-offset: 5px;

    &:hover,
    &:focus-visible {
      text-decoration: underline;
      outline-color: var(--accent);
    }
  }
`;

const Contact = () => (
  <StyledContactSection id="contact">
    <h2 className="numbered-heading overline">What’s Next?</h2>

    <h2 className="title">Get In Touch</h2>

    {profile.contact.map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}

    <a className="email-link" href={`mailto:${email}`}>
      Say Hello
    </a>
    <a className="email-address" href={`mailto:${email}`}>
      {email}
    </a>
  </StyledContactSection>
);

export default Contact;
