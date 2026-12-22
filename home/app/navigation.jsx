'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { destinations } from './catalogue';
import { Icon } from './icons';

export function Navigation({ mobile = false }) {
  const current = usePathname().replace(/\/$/, '') || '/';
  const browsingExperiences = current === '/experiences' || current.startsWith('/experiences/');

  return (
    <nav className={mobile ? 'mobile-nav' : 'desktop-nav'} aria-label={mobile ? 'Bottom navigation' : 'Main navigation'}>
      {destinations.map(({ label, icon, path }) => {
        const destination = path.replace(/\/$/, '') || '/';
        const currentPage = current === destination;
        const currentSection = (destination !== '/' && current.startsWith(destination + '/')) || (destination === '/shop' && browsingExperiences);
        return (
          <Link key={path} href={path} aria-current={currentPage ? 'page' : currentSection ? 'location' : undefined} prefetch={false}>
            {mobile && <Icon name={icon} />}
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
