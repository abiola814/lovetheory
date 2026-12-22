import Image from 'next/image';
import Link from 'next/link';
import { Icon, IconLibrary } from './icons';
import { Navigation } from './navigation';

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="LOVETHEORY home" prefetch={false}>
      <span className="brand-wordmark">
        <Image src="/assets/lovetheory-logo.jpeg" alt="" width={1254} height={1254} loading="eager" />
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <>
      <IconLibrary />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="masthead-bar">
          <Brand />
          <Navigation />
          <div className="header-actions">
            <Link href="/search/" className="icon-button" aria-label="Search" prefetch={false}><Icon name="search" /></Link>
            <Link href="/cart/" className="icon-button" aria-label="Cart" prefetch={false}><Icon name="bag" /></Link>
            <Link href="/menu/" className="icon-button menu-toggle" aria-label="Menu" prefetch={false}><Icon name="menu" /></Link>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div><Brand /><p>Where feelings become experiences.</p></div>
          <nav aria-label="Footer navigation">
            <Link href="/shop/" prefetch={false}>Shop</Link>
            <Link href="/experiences/" prefetch={false}>Experiences</Link>
            <Link href="/how-it-works/" prefetch={false}>How It Works</Link>
            <Link href="/account/" prefetch={false}>Account</Link>
          </nav>
        </div>
      </footer>
      <Navigation mobile />
    </>
  );
}
