import { notFound } from 'next/navigation';
import { categories, letterTemplates, slugify } from '../../../catalogue';
import { ExperienceGrid, LetterGrid, PageIntro, SectionTitle } from '../../../ui';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.entries(categories).flatMap(([category, { items }]) =>
    items.map((label) => ({ category, occasion: slugify(label) })),
  );
}

export async function generateMetadata({ params }) {
  const { category, occasion } = await params;
  return { title: categories[category]?.items.find((label) => slugify(label) === occasion) };
}

export default async function OccasionPage({ params }) {
  const { category: id, occasion } = await params;
  const category = categories[id];
  const title = category?.items.find((label) => slugify(label) === occasion);
  if (!title) notFound();

  return (
    <>
      <PageIntro
        title={title}
        description="Tell your story with a letter, a memory-filled video, or a gift."
        image={id}
        items={[[ 'Shop', '/shop/' ], [category.title, '/shop/' + id + '/'], [title]]}
      />
      <section className="section compact-section" aria-labelledby="occasion-experiences">
        <SectionTitle id="occasion-experiences" title="Choose an experience" />
        <ExperienceGrid category={id} />
      </section>
      <section className="section compact-section" aria-labelledby="occasion-letters">
        <SectionTitle id="occasion-letters" title="DEAR YOU letter designs" />
        <LetterGrid letters={letterTemplates.filter((letter) => letter.category === id)} />
      </section>
    </>
  );
}
