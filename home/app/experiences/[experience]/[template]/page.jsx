import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories, experiences, letterTemplates, sampleLetters } from '../../../catalogue';
import { experienceSamples } from '../../../experience-samples';
import { LetterArtwork, SelectLetter } from '../../../letter-flow';
import { StoryPreview } from '../../../story-preview';
import { PageIntro } from '../../../ui';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...letterTemplates.map(({ id }) => ({ experience: 'dear-you', template: id })),
    ...Object.entries(experienceSamples).flatMap(([experience, samples]) =>
      samples.map(({ id }) => ({ experience, template: id })),
    ),
  ];
}

export async function generateMetadata({ params }) {
  const { experience, template } = await params;
  const collection = experience === 'dear-you' ? letterTemplates : experienceSamples[experience];
  return { title: collection?.find(({ id }) => id === template)?.title };
}

function SamplePage({ experience, sample }) {
  const story = experience === 'our-story';
  return (
    <>
      <PageIntro
        title={sample.title}
        description={sample.description}
        image={story ? undefined : sample.art}
        items={[[ 'Experiences', '/experiences/' ], [experiences[experience].title, '/experiences/' + experience + '/'], [sample.title]]}
      />
      {story ? (
        <>
          <StoryPreview />
          <p className="sample-note">This is an example made with sample imagery. Video ordering opens with the full shop.</p>
        </>
      ) : (
        <section className="feature-panel">
          <h2>A gift idea to try</h2>
          <p>{sample.example}</p>
          <p>Partner products, prices, and delivery options will be added when ordering opens.</p>
          <Link className="text-link" href={'/shop/' + sample.category + '/'} prefetch={false}>See related occasions</Link>
        </section>
      )}
    </>
  );
}

export default async function ExperienceDetailPage({ params }) {
  const { experience, template } = await params;
  if (experience !== 'dear-you') {
    const sample = experienceSamples[experience]?.find(({ id }) => id === template);
    if (!sample) notFound();
    return <SamplePage experience={experience} sample={sample} />;
  }

  const letter = letterTemplates.find(({ id }) => id === template);
  if (!letter) notFound();

  return (
    <>
      <PageIntro
        title={letter.title}
        description="Preview a DEAR YOU letter design before adding your own words."
        items={[[ 'Experiences', '/experiences/' ], [ 'DEAR YOU', '/experiences/dear-you/' ], [letter.title]]}
      />
      <div className="detail-grid">
        <LetterArtwork recipient="you" message={sampleLetters[letter.category]} sender="With love" theme={letter.category} style={letter.style} />
        <div className="feature-panel">
          <p className="caption">{categories[letter.category].title}</p>
          <h2>Make it yours</h2>
          <p>Try an example checkout, then add your message and open the finished letter on this device.</p>
          <div className="actions">
            <SelectLetter id={letter.id} />
            <Link className="text-link" href={'/experiences/dear-you/#' + letter.category} prefetch={false}>See more designs</Link>
          </div>
        </div>
      </div>
    </>
  );
}
