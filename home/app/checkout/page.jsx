import { CheckoutContents } from '../letter-flow';
import { PageIntro } from '../ui';

export const metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return <><PageIntro title="Checkout" /><CheckoutContents /></>;
}
