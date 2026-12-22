export const storySample = {
  id: 'the-chapters-of-us',
  title: 'The Chapters of Us',
  art: 'video',
  description: 'A short, three-chapter example of how OUR STORY brings memories together.',
  action: 'Open the sample',
};

export const storyChapters = [
  { title: 'How it started', text: 'One ordinary day gave us a story worth telling.', art: 'hero', width: 1440, height: 960 },
  { title: 'The little things', text: 'The small moments are the ones I keep coming back to.', art: 'romance', width: 262, height: 116 },
  { title: 'Here’s to us', text: 'And to all the chapters we haven’t lived yet.', art: 'celebrations', width: 263, height: 116 },
];

export const giftCollections = [
  {
    id: 'romantic-gestures',
    title: 'Romantic gestures',
    art: 'romance',
    category: 'romance',
    description: 'Flowers and keepsakes for anniversaries, Valentine’s Day, and just because.',
    example: 'Imagine a bouquet with a note about a moment the two of you still talk about.',
    action: 'Explore the collection',
  },
  {
    id: 'birthday-surprises',
    title: 'Birthday surprises',
    art: 'birthdays',
    category: 'birthdays',
    description: 'Sweet treats and small surprises for birthdays and milestones.',
    example: 'Pair a sweet treat with a message about what you’re proud of them for this year.',
    action: 'Explore the collection',
  },
  {
    id: 'thoughtful-keepsakes',
    title: 'Thoughtful keepsakes',
    art: 'thoughtful',
    category: 'thoughtful',
    description: 'Small comforts and personal keepsakes for someone who’s on your mind.',
    example: 'A favourite mug and a handwritten note can make an ordinary morning feel special.',
    action: 'Explore the collection',
  },
];

export const experienceSamples = {
  'our-story': [storySample],
  'physical-gifts': giftCollections,
};
