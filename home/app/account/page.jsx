import Link from 'next/link';
import { Icon } from '../icons';
import { PageIntro } from '../ui';

export const metadata = { title: 'Account' };

export default function AccountPage() {
  return (
    <>
      <PageIntro title="Your account" description="Sign-in, personal details, and payment records will open with the full shop." />
      <div className="route-list">
        <Link href="/account/orders/" prefetch={false}><Icon name="bag" /><span>Example orders</span></Link>
        <Link href="/my-experiences/" prefetch={false}><Icon name="heart" /><span>My Experiences</span></Link>
        <Link href="/how-it-works/" prefetch={false}><Icon name="help" /><span>How It Works</span></Link>
      </div>
    </>
  );
}
