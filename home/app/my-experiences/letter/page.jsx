import { Suspense } from 'react';
import { SavedLetter } from '../../letter-flow';
import { PageIntro } from '../../ui';

export const metadata = { title: 'Your Letter' };

export default function SavedLetterPage() {
  return (
    <>
      <PageIntro title="Your letter" items={[[ 'My Experiences', '/my-experiences/' ], ['Your letter']]} />
      <Suspense fallback={<p>Opening your letter…</p>}><SavedLetter /></Suspense>
    </>
  );
}
