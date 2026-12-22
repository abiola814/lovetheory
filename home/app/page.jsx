import Image from 'next/image';
import Link from 'next/link';
import { categories } from './catalogue';
import { Icon } from './icons';
import { SceneStage } from './scene-stage';
import { TiltGroup } from './tilt-group';
import { ExperienceGrid } from './ui';
import './home.css';

export default function HomePage() {
  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero-copy">
          <h1 id="hero-title">
            <span>Create</span>
            <span>Unforgettable</span>
            <em>Moments</em>
          </h1>
          <p>Thoughtful gifts. Meaningful experiences. All in one place.</p>
          <Link className="home-button" href="/experiences/" prefetch={false}>Explore our experiences <Icon name="arrow" /></Link>
        </div>
        <div className="home-hero-photo">
          <Image src="/assets/hero.webp" alt="A couple in burgundy sharing a quiet moment" width={1440} height={960} loading="eager" fetchPriority="high" />
        </div>
        <SceneStage model="hero" className="hero-scene" />
      </section>

      <section className="home-section" aria-labelledby="occasion-title">
        <h2 className="ornament" id="occasion-title">Shop by Occasion</h2>
        <TiltGroup className="occasion-grid">
          {Object.entries(categories).map(([id, category], index) => (
            <Link className="occasion-card" data-tilt href={'/shop/' + id + '/'} key={id} prefetch={false}>
              <span className="occasion-image">
                <Image src={'/assets/' + id + '.webp'} alt="" width={263} height={116} loading={index < 2 ? 'eager' : 'lazy'} />
              </span>
              <h3>{category.title}</h3>
              <span className="occasion-arrow"><Icon name="arrow" /></span>
            </Link>
          ))}
        </TiltGroup>
      </section>

      <section className="dear-banner" aria-labelledby="dear-title">
        <SceneStage model="envelope" className="envelope-stage"><span className="envelope-fallback" /></SceneStage>
        <div className="dear-copy">
          <h2 id="dear-title">Digital Experiences</h2>
          <p>Share love in creative new ways.</p>
          <Link className="home-button home-button-light" href="/experiences/dear-you/" prefetch={false}>Discover DEAR YOU <Icon name="arrow" /></Link>
        </div>
      </section>

      <section className="home-section" aria-labelledby="experience-title">
        <h2 className="ornament" id="experience-title"><span><em>The</em> LOVETHEORY <em>Experience</em></span></h2>
        <p className="ornament-lead">More than gifts — it’s a feeling.</p>
        <TiltGroup className="home-experiences" selector=".experience-card">
          <ExperienceGrid />
        </TiltGroup>
        <Link className="text-link home-more" href="/how-it-works/" prefetch={false}>See how it works</Link>
      </section>
    </div>
  );
}
