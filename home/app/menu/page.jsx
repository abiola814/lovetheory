import Link from 'next/link';
import { destinations } from '../catalogue';
import { Icon } from '../icons';
import { PageIntro } from '../ui';

export const metadata = { title: 'Menu' };

export default function MenuPage() {
  return (
    <>
      <PageIntro title="Menu" />
      <div className="route-list">
        {destinations.map(({ label, icon, path }) => (
          <Link href={path} key={path} prefetch={false}><Icon name={icon} /><span>{label}</span></Link>
        ))}
        <Link href="/search/" prefetch={false}><Icon name="search" /><span>Search</span></Link>
        <Link href="/cart/" prefetch={false}><Icon name="bag" /><span>Cart</span></Link>
      </div>
    </>
  );
}
