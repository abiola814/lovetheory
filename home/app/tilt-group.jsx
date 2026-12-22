'use client';

import { useEffect, useRef } from 'react';

// Tilts matching cards toward a fine pointer and moves a highlight with it.
// The CSS reads --rx, --ry, --gx and --gy; touch screens keep the resting 3D styling.
export function TiltGroup({ className, selector = '[data-tilt]', children }) {
  const root = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cards = [...root.current.querySelectorAll(selector)];

    function move(event) {
      if (!fine.matches || motion.matches) return;
      const card = event.currentTarget;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.dataset.tilting = '';
      card.style.setProperty('--rx', ((.5 - y) * 11).toFixed(2) + 'deg');
      card.style.setProperty('--ry', ((x - .5) * 13).toFixed(2) + 'deg');
      card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    }

    function leave(event) {
      const card = event.currentTarget;
      delete card.dataset.tilting;
      for (const property of ['--rx', '--ry', '--gx', '--gy']) card.style.removeProperty(property);
    }

    for (const card of cards) {
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
    }
    return () => {
      for (const card of cards) {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
      }
    };
  }, [selector]);

  return <div className={className} ref={root}>{children}</div>;
}
