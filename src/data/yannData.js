const photo = (number, id, label, note, alt, rotate = 0) => ({
  id, label, note, alt, rotate,
  className: `photo-card--${id}`,
  src: `/images/yann-${number}-650.webp`,
  srcSet: `/images/yann-${number}-650.webp 650w, /images/yann-${number}-1100.webp 1100w`,
})

export const heroPhotos = [
  photo(1, 'care', 'NASA’s most wanted 🔥', 'gravity never stood a chance', 'Yann posing on a staircase in a black outfit', -4),
  photo(2, 'softball', 'Damn, Yann 😮‍💨', 'my screen needs a moment', 'Yann wearing glasses in a white top', 4),
  photo(3, 'music', 'Canada Dry, me thirsty 😏', 'the ginger ale is innocent', 'Yann playfully posing with ginger ale', 3),
  photo(7, 'campus', 'That smile though 😍', 'illegal levels of charm', 'Yann smiling in a pearl necklace', -3),
]
export const featurePhoto = photo(5, 'feature', 'Certified fire 🔥', 'NASA has left the chat', 'Yann posing on a staircase')
export const extraPhotos = [
  photo(4, 'extra-1', 'Focus mode: failed 🫠', 'my code wasn’t the problem', 'Yann taking a mirror portrait'),
  photo(6, 'extra-2', 'Red alert 🚨', 'even my laptop is overheating', 'Yann posing in a red outfit'),
]

export const profileCards = [
  { icon: 'care', title: 'Dangerously fine 🔥', copy: 'Respectfully, damn.', tone: 'peach', note: 'my professionalism is under review' },
  { icon: 'softball', title: 'Dance floor trouble 💃', copy: 'I build websites. You might break my rhythm.', tone: 'lavender', note: 'challenge accepted' },
  { icon: 'music', title: 'Expanded Universe 🎙️', copy: 'Put me on your podcast. I dare you.', tone: 'blush', note: 'unfiltered episode?' },
  { icon: 'location', title: 'Coffee vs Yann ☕', copy: 'Watched your YouTube. My coffee lost its job.', tone: 'cream', note: 'too hot to compete' },
  { icon: 'height', title: 'Reality TV material 🍿', copy: 'Our banter deserves its own season.', tone: 'rose', note: 'no scripts, just chemistry' },
  { icon: 'school', title: 'Skills exchange 😏', copy: 'I showed you what my hands can code. Your turn.', tone: 'butter', note: 'strictly a talent exchange… obviously' },
]
export const assessmentItems = [
  { label: 'Temperature: unfair 🔥', note: 'My laptop needs a cooling fan.' },
  { label: 'Confidence: lethal 😮‍💨', note: 'You know exactly what you’re doing.' },
  { label: 'Humour: dangerously good 😈', note: 'NASA joke passed. That’s chemistry.' },
  { label: 'Distraction: 100% 🫠', note: 'The browser is innocent. I am not focused.' },
  { label: 'Verdict: Hamilton soon? 🚀', note: 'This connection deserves an offline demo.' },
]
export const classifiedItems = [
  'Your signature dish 🍝',
  'Your best dance move 💃',
  'Your unfiltered podcast questions 🎙️',
  'What makes you laugh the hardest? 😏',
  'Your secret favourite talent 👀',
  'Are we getting coffee or causing trouble? ☕',
  'What’s your life skill? I just showed you mine.',
]
export const storySections = [
  { id: 'intro', label: 'For you' }, { id: 'the-file', label: 'The Yann file' },
  { id: 'assessment', label: 'My verdict' }, { id: 'classified', label: 'Still curious' },
  { id: 'touch-game', label: 'Catch the rocket' }, { id: 'genuine', label: 'Real talk' },
  { id: 'invitation', label: 'Your move' }, { id: 'final-card', label: 'One last thing' },
]
export const inviteChoices = [
  { id: 'launch', icon: 'launch', label: 'Hamilton, let’s go 🔥', heading: 'Damn. That’s a good plot twist.', copy: 'You pick the day. I’ll bring the charm.', status: 'Mission approved 🚀', message: 'Alright Mahak, Hamilton it is 😏 Let’s pick a day.' },
  { id: 'maybe', icon: 'maybe', label: 'Maybe. More rizz first 😏', heading: 'Challenge accepted.', copy: 'Fair. I’m not running out of jokes anytime soon.', status: 'Mission pending ☕', message: 'Not bad, Mahak 😏 Let’s talk a little more first.' },
  { id: 'decline', icon: 'decline', label: 'Not this time 🤍', heading: 'All good, Yann.', copy: 'Glad I got to show you what I do.', status: 'No pressure. Ever.', message: 'Thanks for the website, Mahak. I’ll pass on meeting up for now.' },
]
