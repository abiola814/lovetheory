import { CartContents } from '../letter-flow';
import { PageIntro } from '../ui';

export const metadata = { title: 'Cart' };

export default function CartPage() {
  return <><PageIntro title="Your cart" /><CartContents /></>;
}
