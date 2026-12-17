const photo = (number, id, label, note, alt, rotate = 0) => ({
  id, label, note, alt, rotate,
  className: `photo-card--${id}`,
  src: `/images/yann-${number}-650.jpg`,
  srcSet: `/images/yann-${number}-650.jpg 650w, /images/yann-${number}-1100.jpg 1100w`,
  fallback: `/images/yann-${number}-650.webp`,
})

export const heroPhotos = [
  photo(1, 'care', 'Main character 🔥', 'That outfit deserves its own episode.', 'Yann posing on a staircase in a black outfit', -4),
  photo(2, 'softball', 'Pretty & trouble 😉', 'Those glasses are unfair.', 'Yann wearing glasses in a white top', 4),
  photo(3, 'music', 'Canada Dry, me thirsty 😂', 'The ginger ale is innocent.', 'Yann playfully posing with ginger ale', 3),
  photo(7, 'campus', 'That smile though 😍', 'Definitely worth a second look.', 'Yann smiling in a pearl necklace', -3),
]
export const featurePhoto = photo(5, 'feature', 'A whole vibe 🔥', 'Elegance looks good on you.', 'Yann posing on a staircase')
export const extraPhotos = [
  photo(4, 'extra-1', 'Mirror approved 😉', 'Camera loves you.', 'Yann taking a mirror portrait'),
  photo(6, 'extra-2', 'Red alert 🔥', 'Red deserves a standing ovation.', 'Yann posing in a red outfit'),
]

export const assessmentItems = [
  { label: 'Yannka’s Expanded Universe 🎙️', note: 'A woman with a mic, her own ideas and a whole universe. Impressive.' },
  { label: 'Guest audition 😉', note: 'I build websites. You host the conversation. Put me on your podcast sometime.' },
]
export const classifiedItems = [
  'What’s your secret talent? 👀',
  'Your most unfiltered podcast question 🎙️',
  'Coffee or a little trouble in Hamilton? ☕',
]
export const storySections = [
  { id: 'intro', label: 'For you' }, { id: 'assessment', label: 'Your universe' },
  { id: 'classified', label: 'Still curious' }, { id: 'touch-game', label: 'Catch the mic' },
  { id: 'genuine', label: 'Real talk' }, { id: 'invitation', label: 'Your move' },
  { id: 'final-card', label: 'One last thing' },
]
export const inviteChoices = [
  { id: 'launch', icon: 'launch', label: 'Hamilton, let’s go 🔥', heading: 'Damn. That’s a good plot twist.', copy: 'You pick the day. I’ll bring the charm.', status: 'Hamilton it is 🔥', message: 'Alright Mahak, Hamilton it is 😉 Let’s pick a day.' },
  { id: 'maybe', icon: 'maybe', label: 'Maybe. More rizz first 😉', heading: 'Challenge accepted.', copy: 'Fair. I’m not running out of jokes anytime soon.', status: 'More conversation ☕', message: 'Not bad, Mahak 😉 Let’s talk a little more first.' },
  { id: 'decline', icon: 'decline', label: 'Not this time 🤍', heading: 'All good, Yann.', copy: 'Glad I got to show you what I do.', status: 'No pressure. Ever.', message: 'Thanks for the website, Mahak. I’ll pass on meeting up for now.' },
]
