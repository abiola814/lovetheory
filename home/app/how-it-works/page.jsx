import Link from 'next/link';
import { PageIntro } from '../ui';

export const metadata = { title: 'How It Works' };

const steps = [
  ['Choose an occasion', 'Start with the moment you want to celebrate.'],
  ['Choose an experience', 'Explore interactive letters, personalised videos, or gifts from partner brands.'],
  ['Preview a design', 'See an example and choose the option that suits the occasion.'],
  ['Complete checkout', 'Checkout will support guest purchases. Try the sample checkout with a DEAR YOU letter.'],
  ['Make it personal', 'Add your words or the photos and clips your experience calls for.'],
  ['Receive your experience', 'Reopen finished letters from My Experiences. Email delivery and partner fulfilment will open with the full shop.'],
];

const questions = [
  ['Can I try a letter as a guest?', 'Yes. Pick a DEAR YOU design and choose the demo checkout. It works without an account or payment details.'],
  ['Where is my finished letter?', 'Open My Experiences in the same browser. Use Download letter to keep a copy you can open offline or share as a file.'],
  ['When can I order a video or physical gift?', 'The video and gift pages describe the experiences. Orders and delivery will open with the full shop.'],
];

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro title="How it works" description="From choosing an occasion to making the gift your own." image="gift" />
      <ol className="steps">
        {steps.map(([title, text]) => <li key={title}><div><h2>{title}</h2><p>{text}</p></div></li>)}
      </ol>
      <Link className="button button-primary" href="/shop/" prefetch={false}>Choose an occasion</Link>
      <section className="section compact-section faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Common questions</h2>
        {questions.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
    </>
  );
}
