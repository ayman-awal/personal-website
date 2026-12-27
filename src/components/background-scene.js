import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { usePrefersReducedMotion } from '@hooks';

const StyledScene = styled.div`
  position: fixed;
  inset: -160px 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background: var(--background);

  .plane {
    position: absolute;
    inset: 0;
  }

  .plane-back {
    background: var(--section-tint-light);
    clip-path: polygon(0 0, 100% 0, 100% 54%, 0 28%);
    transform: translate3d(0, var(--parallax-back, 0px), 0);
    opacity: 0.18;
  }

  .plane-front {
    background: var(--section-tint);
    clip-path: polygon(0 44%, 63% 12%, 100% 46%, 100% 100%, 0 76%);
    transform: translate3d(0, var(--parallax-front, 0px), 0);
    opacity: 0.12;
  }

  @media (prefers-reduced-motion: no-preference) {
    .plane {
      will-change: transform;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .plane {
      transform: none;
    }
  }
`;

const BackgroundScene = () => {
  const scene = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const element = scene.current;
    let frame = null;
    const update = () => {
      frame = null;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
      element.style.setProperty('--parallax-back', `${progress * 140}px`);
      element.style.setProperty('--parallax-front', `${progress * -90}px`);
    };
    const scheduleUpdate = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(update);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
      element.style.removeProperty('--parallax-back');
      element.style.removeProperty('--parallax-front');
    };
  }, [prefersReducedMotion]);

  return (
    <StyledScene ref={scene} aria-hidden="true" className="background-scene">
      <span className="plane plane-back" />
      <span className="plane plane-front" />
    </StyledScene>
  );
};

export default BackgroundScene;
