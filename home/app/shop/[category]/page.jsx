import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories, slugify } from '../../catalogue';
import { PageIntro, SectionTitle } from '../../ui';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  return { title: categories[category]?.title };
}

export default async function CategoryPage({ params }) {
  const { category: id } = await params;
  const category = categories[id];
  if (!category) notFound();

  return (
    <>
      <PageIntro title={category.title} description={category.description} image={id} items={[[ 'Shop', '/shop/' ], [category.title]]} />
      <section className="section compact-section" aria-labelledby="occasion-heading">
        <SectionTitle id="occasion-heading" title="Choose an occasion" />
        <div className="occasion-list">
          {category.items.map((label) => (
            <Link className="occasion-link" href={'/shop/' + id + '/' + slugify(label) + '/'} key={label} prefetch={false}>
              <h3>{label}</h3>
              <span>Explore experiences</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
