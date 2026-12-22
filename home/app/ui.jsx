import Image from 'next/image';
import Link from 'next/link';
import { categories, experiences } from './catalogue';
import { Icon } from './icons';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/" prefetch={false}>Home</Link></li>
        {items.map(([label, path]) => (
          <li key={label}>{path ? <Link href={path} prefetch={false}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function PageIntro({ title, description, items, image }) {
  return (
    <>
      <Breadcrumbs items={items ?? [[title]]} />
      <section className={image ? 'page-intro page-intro-art' : 'page-intro'}>
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {image && <Image src={'/assets/' + image + '.webp'} alt="" width={263} height={116} />}
      </section>
    </>
  );
}

export function SectionTitle({ title, id, description, link }) {
  return (
    <div className="section-title">
      <div>
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && <Link className="text-link" href={link[1]} prefetch={false}>{link[0]}</Link>}
    </div>
  );
}

export function CategoryGrid() {
  return (
    <div className="category-grid">
      {Object.entries(categories).map(([id, category], index) => (
        <Link className="category-card" href={'/shop/' + id + '/'} key={id} prefetch={false}>
          <span className="category-image">
            <Image src={'/assets/' + id + '.webp'} alt="" width={263} height={116} loading={index < 3 ? 'eager' : 'lazy'} />
          </span>
          <div className="category-caption">
            <h3>{category.title}</h3>
            <span>{category.items.length} occasions</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ExperienceGrid({ category } = {}) {
  return (
    <div className="experience-grid">
      {Object.entries(experiences).map(([id, experience]) => {
        const hash = category && id === 'dear-you' ? '#' + category : '';
        return (
          <Link href={'/experiences/' + id + '/' + hash} className={'experience-card theme-' + experience.theme} key={id} prefetch={false}>
            <div className="experience-picture">
              <Image src={'/assets/' + experience.art + '.webp'} alt="" width={176} height={115} />
            </div>
            <div className="experience-copy">
              <p className="experience-kind">{experience.kind}</p>
              <h3>{experience.title}</h3>
              <p>{experience.description}</p>
              <span className="experience-action">{experience.action}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function LetterGrid({ letters }) {
  return (
    <div className="letter-grid">
      {letters.map((letter, index) => (
        <Link className="letter-card" key={letter.id} href={'/experiences/dear-you/' + letter.id + '/'} prefetch={false}>
          <div className={'letter-card-art letter-tone-' + index % 3} aria-hidden="true"><Icon name="heart" /></div>
          <div><h3>{letter.title}</h3><span>Preview letter</span></div>
        </Link>
      ))}
    </div>
  );
}
