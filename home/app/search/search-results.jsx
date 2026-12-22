'use client';

import Link from 'next/link';
import { useState } from 'react';
import { categories, experiences, letterTemplates, slugify } from '../catalogue';
import { experienceSamples } from '../experience-samples';

const categoryResults = Object.entries(categories).map(([id, { title }]) => ({
  title,
  path: '/shop/' + id + '/',
  context: 'Occasion category',
}));

const searchIndex = [
  ...categoryResults,
  ...Object.entries(categories).flatMap(([id, category]) => category.items.map((title) => ({
    title,
    path: '/shop/' + id + '/' + slugify(title) + '/',
    context: category.title,
  }))),
  ...Object.entries(experiences).map(([id, { title, kind }]) => ({
    title,
    path: '/experiences/' + id + '/',
    context: kind,
  })),
  ...letterTemplates.map(({ id, title }) => ({
    title,
    path: '/experiences/dear-you/' + id + '/',
    context: 'DEAR YOU letter',
  })),
  ...Object.entries(experienceSamples).flatMap(([experience, samples]) => samples.map(({ id, title }) => ({
    title,
    path: '/experiences/' + experience + '/' + id + '/',
    context: experiences[experience].title,
  }))),
];

export function SearchResults() {
  const [value, setValue] = useState('');
  const query = slugify(value);
  const results = query ? searchIndex.filter(({ title, context }) => slugify(title + ' ' + context).includes(query)) : categoryResults;

  return (
    <section className="search-page" aria-label="Catalogue search">
      <label className="field">
        Search the catalogue
        <input type="search" value={value} onChange={(event) => setValue(event.target.value)} placeholder="Try “Valentine” or “letter”" autoComplete="off" />
      </label>
      <p className="search-status" aria-live="polite">{query ? results.length + (results.length === 1 ? ' result' : ' results') : 'Browse by occasion'}</p>
      {results.length ? (
        <div className="route-list">
          {results.map(({ title, context, path }) => <Link href={path} key={path} prefetch={false}><span>{title}</span><small>{context}</small></Link>)}
        </div>
      ) : <p>Try a different occasion or experience.</p>}
    </section>
  );
}
