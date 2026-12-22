import { PersonalisationForm } from '../letter-flow';
import { PageIntro } from '../ui';

export const metadata = { title: 'Personalise Your Letter' };

export default function PersonalisePage() {
  return (
    <>
      <PageIntro title="Personalise your letter" description="Your example letter is saved on this device." />
      <PersonalisationForm />
    </>
  );
}
