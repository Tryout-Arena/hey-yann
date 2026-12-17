const photo = (number, id, label, note, alt, rotate = 0) => ({
  id, label, note, alt, rotate,
  className: `photo-card--${id}`,
  src: `/images/yann-${number}-650.webp`,
  srcSet: `/images/yann-${number}-650.webp 650w, /images/yann-${number}-1100.webp 1100w`,
})

export const heroPhotos = [
  photo(1, 'care', 'NASA’s prime suspect', 'gravity is struggling', 'Yann posing on a staircase in a black outfit', -4),
  photo(2, 'softball', 'CEO of main character energy', 'the mirror passed its interview', 'Yann wearing glasses in a white top', 4),
  photo(3, 'music', 'Canada Dry, Mahak speechless', 'not even the drink can compete', 'Yann playfully posing with ginger ale', 3),
  photo(7, 'campus', 'The plot twist', 'the universe has excellent taste', 'Yann smiling in a pearl necklace', -3),
]
export const featurePhoto = photo(5, 'feature', 'NASA, explain yourself', 'even gravity has favourites', 'Yann posing on a staircase')
export const extraPhotos = [
  photo(4, 'extra-1', 'My code stopped compiling', 'apparently even JavaScript gets distracted', 'Yann taking a mirror portrait'),
  photo(6, 'extra-2', 'The final boss of distractions', 'respectfully, the Wi-Fi lost connection', 'Yann posing in a red outfit'),
]

export const profileCards = [
  { icon: 'care', title: 'Main character energy', copy: 'Some people enter a room. You make it feel like the season finale.', tone: 'peach', note: 'the camera loves its job' },
  { icon: 'softball', title: 'The dance floor', copy: 'I can build responsive websites. Keeping up with you on a dance floor might need a software update.', tone: 'lavender', note: 'beta testing required' },
  { icon: 'music', title: 'Yannka’s Expanded Universe', copy: 'A podcast, a YouTube channel and a universe? You really said the world wasn’t enough.', tone: 'blush', note: 'NASA is taking notes' },
  { icon: 'location', title: 'The coffee situation', copy: 'I watched your channel and my coffee filed a complaint. Apparently it’s no longer the hottest thing in my morning.', tone: 'cream', note: 'caffeine has competition' },
  { icon: 'height', title: 'Reality TV expert', copy: 'I have a feeling our first hangout would get renewed for another episode.', tone: 'rose', note: 'no scripted drama, though' },
  { icon: 'school', title: 'A website for your universe', copy: 'You wanted a website. I wanted an excuse to impress you. Looks like we both have excellent timing.', tone: 'butter', note: 'call it a very unofficial demo' },
]
export const assessmentItems = [
  { label: 'Confidence: off the charts', note: 'Even my CSS couldn’t contain that energy.' },
  { label: 'Sense of humour: NASA approved', note: 'You laughed at my rocket joke. That’s my favourite launch so far.' },
  { label: 'Coffee replacement: 100%', note: 'My barista may need a new career.' },
  { label: 'Creative energy: dangerously good', note: 'An expanded universe deserves more than a landing page.' },
  { label: 'Final verdict', note: 'I’d trade one perfect line of code for one real conversation with you.' },
]
export const classifiedItems = [
  'the recipe that could make me forget takeout',
  'the song that gets you dancing instantly',
  'whether your podcast accepts suspiciously charming guests',
  'what makes you laugh until your makeup is at risk',
  'your ideal reality TV plot twist',
  'coffee, a walk, or a spontaneous adventure?',
  'the rest of the universe I’d rather discover through conversation',
]
export const storySections = [
  { id: 'intro', label: 'For you' }, { id: 'the-file', label: 'The Yann file' },
  { id: 'assessment', label: 'My verdict' }, { id: 'classified', label: 'Still curious' },
  { id: 'touch-game', label: 'Catch the rocket' }, { id: 'genuine', label: 'Real talk' },
  { id: 'invitation', label: 'Your move' }, { id: 'final-card', label: 'One last thing' },
]
export const inviteChoices = [
  { id: 'launch', icon: 'launch', label: 'Yes, let’s launch 🚀', heading: 'Houston, we have chemistry.', copy: 'Coffee, good conversations and one developer trying very hard not to blush. Let’s find a time that works.', status: 'Mission accepted. No rocket fuel required.' },
  { id: 'maybe', icon: 'maybe', label: 'Maybe, convince me ☕', heading: 'A little more evidence?', copy: 'Fair enough. I’m happy to keep talking and let the vibe decide.', status: 'Mission pending. No rush.' },
  { id: 'decline', icon: 'decline', label: 'Not this time 🤍', heading: 'Absolutely fair.', copy: 'Thanks for checking out my little experiment. Wishing you all the best with your universe.', status: 'Your response is respected.' },
]
