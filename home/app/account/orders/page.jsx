import { LibraryContents } from '../../letter-flow';
import { PageIntro } from '../../ui';

export const metadata = { title: 'Example Orders' };

export default function OrdersPage() {
  return (
    <>
      <PageIntro title="Example orders" description="View the demo orders saved on this device." items={[[ 'Account', '/account/' ], ['Example orders']]} />
      <LibraryContents ordersOnly />
    </>
  );
}
