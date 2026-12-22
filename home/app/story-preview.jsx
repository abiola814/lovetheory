'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { storyChapters } from './experience-samples';

const finalChapter = storyChapters.length - 1;

export function StoryPreview() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const chapter = storyChapters[index];

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      if (index === finalChapter) setPlaying(false);
      else setIndex(index + 1);
    }, 4300);
    return () => window.clearTimeout(timeout);
  }, [index, playing]);

  useEffect(() => {
    function pauseWhenHidden() {
      if (document.hidden) setPlaying(false);
    }
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => document.removeEventListener('visibilitychange', pauseWhenHidden);
  }, []);

  function togglePlayback() {
    if (playing) setPlaying(false);
    else {
      if (index === finalChapter) setIndex(0);
      setPlaying(true);
    }
  }

  function move(offset) {
    setPlaying(false);
    setIndex(index + offset);
  }

  return (
    <section className="story-player" aria-label="OUR STORY sample player">
      <div className="story-stage" key={chapter.title}>
        <Image src={'/assets/' + chapter.art + '.webp'} alt="" width={chapter.width} height={chapter.height} loading="eager" />
        <div className="story-caption" aria-live={playing ? 'off' : 'polite'}>
          <h2>{chapter.title}</h2>
          <p>{chapter.text}</p>
        </div>
      </div>
      <div className="story-controls">
        <div className="story-progress" aria-hidden="true">
          {storyChapters.map(({ title }, step) => <span className={step <= index ? 'story-progress-filled' : undefined} key={title} />)}
        </div>
        <p>Chapter {index + 1} of {storyChapters.length}</p>
        <div className="story-buttons">
          <button className="text-link" type="button" disabled={index === 0} onClick={() => move(-1)}>Previous</button>
          <button className="button button-primary" type="button" onClick={togglePlayback}>
            {playing ? 'Pause' : index === finalChapter ? 'Replay sample' : 'Play sample'}
          </button>
          <button className="text-link" type="button" disabled={index === finalChapter} onClick={() => move(1)}>Next</button>
        </div>
      </div>
    </section>
  );
}
