import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig, profile } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;
  position: relative;
  isolation: isolate;

  &:before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: -20px auto -20px 50%;
    width: 100vw;
    transform: translateX(-50%);
    background: var(--section-tint);
    clip-path: polygon(0 0, 100% 5%, 100% 94%, 0 100%);
    pointer-events: none;
  }

  .inner {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  .toolkit-heading {
    margin: 30px 0 14px;
    color: var(--accent);
    font-family: var(--font-sans);
    font-size: var(--fz-xs);
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .skills-list {
    margin: 0;

    .skill-group {
      display: grid;
      grid-template-columns: 125px minmax(0, 1fr);
      gap: 14px;
      padding: 15px 0;
      border-top: 1px solid var(--border);

      @media (max-width: 480px) {
        grid-template-columns: 1fr;
        gap: 6px;
      }

      @media (min-width: 769px) and (max-width: 1080px) {
        grid-template-columns: 1fr;
        gap: 6px;
      }
    }

    dt {
      color: var(--heading);
      font-size: 17px;
      font-weight: 600;
    }

    dd {
      margin: 0;
    }

    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 5px 0;
      padding: 0;
      margin: 0;
      list-style: none;
    }

    li {
      font-size: 17px;
      line-height: 1.65;

      &:not(:last-child):after {
        content: '/';
        margin: 0 8px;
        color: var(--text-muted);
      }
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 340px;
  width: 100%;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: clamp(220px, 72vw, 320px);
    max-width: 100%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    padding: 10px;
    width: 100%;
    border: 1px solid var(--border);
    border-radius: var(--border-radius);
    background-color: var(--surface);

    @media (prefers-reduced-motion: no-preference) {
      &:hover {
        transform: translateY(-3px);
      }
    }

    .img {
      width: 100%;
      border-radius: 6px;
      overflow: hidden;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            {profile.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="toolkit" aria-labelledby="toolkit-heading">
            <h3 id="toolkit-heading" className="toolkit-heading">
              My technical toolkit
            </h3>
            <dl className="skills-list">
              {profile.skillGroups.map(({ label, items }) => (
                <div className="skill-group" key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <ul>
                      {items.map(skill => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/me.jpg"
              width={600}
              quality={90}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Portrait of Ayman Awal"
            />
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
