import { LibraryContents } from '../letter-flow';
import { PageIntro } from '../ui';

export const metadata = { title: 'My Experiences' };

export default function LibraryPage() {
  return (
    <>
      <PageIntro title="My Experiences" description="Continue an unfinished letter or reopen a finished one saved in this browser." />
      <LibraryContents />
    </>
  );
}
