export const destinations = [
  { label: 'Home', icon: 'home', path: '/' },
  { label: 'Shop', icon: 'bag', path: '/shop/' },
  { label: 'My Experiences', icon: 'heart', path: '/my-experiences/' },
  { label: 'How It Works', icon: 'help', path: '/how-it-works/' },
  { label: 'Account', icon: 'user', path: '/account/' },
];

export const categories = {
  romance: {
    title: 'Love & Romance',
    description: 'For grand gestures, little surprises, and all the ways you say “I love you.”',
    items: ['Valentine’s Day', 'Anniversary', 'Proposal & Engagement', 'Wedding', 'Just Because', 'Long-Distance Love'],
    letters: ['The Love Note', 'All My Heart', 'Forever, In Ink'],
  },
  birthdays: {
    title: 'Birthdays & Milestones',
    description: 'Give the big days and hard-earned wins a celebration of their own.',
    items: ['Birthday', 'Graduation', 'Promotion', 'Personal Achievement'],
    letters: ['Your Special Chapter', 'Here’s to You', 'A Year More Wonderful'],
  },
  friendship: {
    title: 'Friendship & Appreciation',
    description: 'Thank the people who show up, make you laugh, and make life feel lighter.',
    items: ['Best Friends', 'Thank You', 'Friendship Celebration', 'Thoughtful Gesture'],
    letters: ['Between Us', 'Lucky to Have You', 'A Note of Gratitude'],
  },
  'life-moments': {
    title: 'Life’s Special Moments',
    description: 'Mark a new beginning or a chapter you’ll always remember.',
    items: ['Wedding', 'New Baby', 'New Beginning', 'Life Transition'],
    letters: ['Beautiful Beginnings', 'A Moment to Remember', 'With Love, Always'],
  },
  thoughtful: {
    title: 'Thoughtful Moments',
    description: 'Send a little care when someone is on your mind.',
    items: ['Apology', 'Encouragement', 'Missing Someone', 'Unexpected Gesture'],
    letters: ['Words From the Heart', 'I Hope You Know', 'If Only You Knew'],
  },
  celebrations: {
    title: 'Celebrations & Special Events',
    description: 'Make a gathering, holiday, or family tradition a little more personal.',
    items: ['Christmas', 'Easter', 'Mother’s Day', 'Father’s Day', 'Eid', 'Bridal Shower', 'Baby Shower'],
    letters: ['A Little Something for You', 'Wrapped in Love', 'The Joy of You'],
  },
};

export const experiences = {
  'dear-you': {
    title: 'DEAR YOU',
    kind: 'Interactive digital letters',
    description: 'Put your feelings into words and give someone a letter they can open again and again.',
    art: 'letter',
    theme: 'rose',
    action: 'Explore letters',
  },
  'our-story': {
    title: 'OUR STORY',
    kind: 'Personalised videos',
    description: 'Bring your photos, clips, and words together in a video made from your memories.',
    art: 'video',
    theme: 'wine',
    action: 'Explore videos',
  },
  'physical-gifts': {
    title: 'Physical gifts',
    kind: 'Gifts from partner brands',
    description: 'Find a thoughtfully selected gift to give in person or send to someone you love.',
    art: 'gift',
    theme: 'gold',
    action: 'Explore gifts',
  },
};

export function slugify(label) {
  return label.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const letterStyles = ['classic', 'wax', 'framed'];

export const letterTemplates = Object.entries(categories).flatMap(([category, { letters }]) =>
  letters.map((title, index) => ({ title, id: slugify(title), category, style: letterStyles[index] })),
);

export const sampleLetters = {
  romance: 'If I could save one thing about us, it would be the way an ordinary day feels a little more like home when you’re there.',
  birthdays: 'I hope you take a moment today to see how far you’ve come. I’m proud of you, and I can’t wait to see what you do with this next chapter.',
  friendship: 'Thank you for turning the smallest plans into the stories I still tell. I’m lucky I get to do life with you.',
  'life-moments': 'Here’s to this new beginning and everything it holds. I hope you remember how many people are cheering for you, starting with me.',
  thoughtful: 'You came to mind today, and I wanted you to know that I’m thinking of you. There’s no rush to reply.',
  celebrations: 'I hope today is filled with the people and traditions that make it feel like yours. I’m so glad I get to celebrate with you.',
};
