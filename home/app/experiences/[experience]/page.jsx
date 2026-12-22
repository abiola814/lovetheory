import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories, experiences, letterTemplates } from '../../catalogue';
import { experienceSamples } from '../../experience-samples';
import { LetterGrid, PageIntro, SectionTitle } from '../../ui';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(experiences).map((experience) => ({ experience }));
}

export async function generateMetadata({ params }) {
  const { experience } = await params;
  return { title: experiences[experience]?.title };
}

export default async function ExperiencePage({ params }) {
  const { experience: id } = await params;
  const experience = experiences[id];
  if (!experience) notFound();

  return (
    <>
      <PageIntro
        title={experience.title}
        description={experience.description}
        image={experience.art}
        items={[[ 'Experiences', '/experiences/' ], [experience.title]]}
      />
      {id === 'dear-you' ? (
        <>
          <nav aria-label="Letter collections" className="collection-links">
            {Object.entries(categories).map(([key, category]) => (
              <a className="chip" href={'#' + key} key={key}>{category.title}</a>
            ))}
          </nav>
          {Object.entries(categories).map(([key, category]) => (
            <section className="section compact-section" key={key} id={key} aria-labelledby={key + '-title'}>
              <SectionTitle id={key + '-title'} title={category.title} />
              <LetterGrid letters={letterTemplates.filter((letter) => letter.category === key)} />
            </section>
          ))}
        </>
      ) : (
        <section className="section compact-section" aria-labelledby="sample-heading">
          <SectionTitle
            id="sample-heading"
            title={id === 'our-story' ? 'Preview a sample story' : 'Preview the gift collections'}
            description={id === 'our-story' ? 'See how a memory can become a chapter.' : 'Browse gift ideas by occasion. Partner stock and delivery details will be added when ordering opens.'}
          />
          <div className={'category-grid' + (id === 'our-story' ? ' sample-grid' : '')}>
            {experienceSamples[id].map((sample) => (
              <Link className="category-card" key={sample.id} href={'/experiences/' + id + '/' + sample.id + '/'} prefetch={false}>
                <span className="category-image"><Image src={'/assets/' + sample.art + '.webp'} alt="" width={263} height={116} /></span>
                <div className="category-caption">
                  <h3>{sample.title}</h3>
                  <p>{sample.description}</p>
                  <span className="sample-action">{sample.action}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
