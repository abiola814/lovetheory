import Link from 'next/link';
import { PageIntro } from './ui';

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page unavailable" description="Return to the shop to browse the current collection." />
      <Link className="button button-primary" href="/shop/" prefetch={false}>Go to the shop</Link>
    </>
  );
}
