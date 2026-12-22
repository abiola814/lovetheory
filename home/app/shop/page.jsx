import { CategoryGrid, PageIntro } from '../ui';

export const metadata = { title: 'Shop by Occasion' };

export default function ShopPage() {
  return (
    <>
      <PageIntro title="Shop by occasion" description="For every reason to celebrate, and for the days you simply want to show you care." />
      <CategoryGrid />
    </>
  );
}
