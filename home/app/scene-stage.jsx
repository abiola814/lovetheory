'use client';

import { useEffect, useRef, useState } from 'react';

const models = {
  hero: () => import('./hero-model').then((module) => module.createHeroScene),
  envelope: () => import('./envelope-model').then((module) => module.createEnvelopeScene),
};

// Loads a three.js model once its stage scrolls into view and only animates while it stays visible.
// With reduced motion the model renders a single settled frame; without WebGL the children
// (a CSS fallback, if any) remain in place.
export function SceneStage({ model, className, children }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!window.WebGL2RenderingContext || !window.IntersectionObserver || !window.ResizeObserver || navigator.connection?.saveData) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const element = root.current;
    const surface = canvas.current;
    let scene;
    let pending = false;
    let stopped = false;
    let visible = false;
    let frame = 0;

    function draw() {
      if (!scene || !visible) return;
      if (motion.matches) scene.still();
      else if (!document.hidden) scene.render(performance.now());
    }

    function resize() {
      if (!scene) return;
      scene.resize();
      draw();
    }

    function sync() {
      if (scene) {
        scene.setRunning(visible && !motion.matches && !document.hidden);
        draw();
      } else if (visible && !pending) {
        pending = true;
        frame = window.requestAnimationFrame(async () => {
          try {
            const create = await models[model]();
            if (stopped) return;
            scene = create(surface);
            setReady(true);
            resize();
            sync();
          } catch {
            // The fallback stays visible if a graphics context is unavailable.
            if (!stopped) setReady(false);
          }
        });
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: '120px 0px' });
    intersection.observe(element);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
      intersection.disconnect();
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      scene?.dispose();
    };
  }, [model]);

  return (
    <div className={'scene-stage ' + className} ref={root} aria-hidden="true" data-ready={ready}>
      {children}
      <canvas ref={canvas} />
    </div>
  );
}
