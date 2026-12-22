import { PageIntro } from '../ui';
import { SearchResults } from './search-results';

export const metadata = { title: 'Search' };

export default function SearchPage() {
  return (
    <>
      <PageIntro title="Search" description="Look for an occasion, a letter design, or a type of experience." />
      <SearchResults />
    </>
  );
}
