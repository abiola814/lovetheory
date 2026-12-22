import { ExperienceGrid, PageIntro } from '../ui';

export const metadata = { title: 'Find Your Experience' };

export default function ExperiencesPage() {
  return (
    <>
      <PageIntro title="Find your experience" description="Choose the format that fits what you want to say." />
      <ExperienceGrid />
    </>
  );
}
