// ---------------------------------------------------------------------------
// Clover & Kin — game data
// ---------------------------------------------------------------------------

export const SAVE_KEY = 'clover-and-kin-save-v1';
export const SAVE_VERSION = 1;

export const CROP_ORDER = ['carrot', 'strawberry', 'sunflower', 'pumpkin'];

export const CROPS = {
  carrot: {
    id: 'carrot',
    name: 'Carrot',
    seedPrice: 4,
    sellPrice: 11,
    yieldMin: 1,
    yieldMax: 2,
    growTime: 6,
    height: 0.72,
    color: '#ff9848',
  },
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry',
    seedPrice: 8,
    sellPrice: 22,
    yieldMin: 1,
    yieldMax: 2,
    growTime: 6,
    height: 0.55,
    color: '#f25d62',
  },
  sunflower: {
    id: 'sunflower',
    name: 'Sunflower',
    seedPrice: 12,
    sellPrice: 36,
    yieldMin: 1,
    yieldMax: 1,
    growTime: 6,
    height: 1.9,
    color: '#ffd44f',
  },
  pumpkin: {
    id: 'pumpkin',
    name: 'Pumpkin',
    seedPrice: 20,
    sellPrice: 64,
    yieldMin: 1,
    yieldMax: 1,
    growTime: 6,
    height: 0.6,
    color: '#ff9f46',
  },
};

export const SEED_ORDER = CROP_ORDER;
export const STAGE_TIME = 6; // seconds per growth stage while watered
export const TREAT_PRICE = 6;
export const WEDDING_COST = 30;
export const MAX_HEARTS = 4;
export const HEART_VALUE = 25;
export const PET_FRIENDSHIP = 20;
export const TREAT_FRIENDSHIP = 25;
export const PET_COOLDOWN = 750;
export const MAX_CHILDREN = 2;
export const PLAYER_SPEED = 4.9;

export const TOOLS = [
  { id: 'hoe', label: 'Hoe', icon: 'i-hoe', key: '1' },
  { id: 'seeds', label: 'Seeds', icon: 'i-seed', key: '2' },
  { id: 'water', label: 'Water', icon: 'i-water', key: '3' },
  { id: 'harvest', label: 'Harvest', icon: 'i-basket', key: '4' },
];

export const SPECIES = {
  cat: {
    id: 'cat',
    label: 'Cat',
    avatar: 'av-cat',
    palette: {
      main: '#f3b18a',
      accent: '#dd9169',
      belly: '#fff2e3',
      inner: '#ffb6c1',
      nose: '#e88695',
    },
    trait: 'Sweet & dreamy',
    quips: [
      'Purrr... that is the spot!',
      'You are my favorite human.',
      'I dreamed of a sunny windowsill.',
      'More cuddles, please!',
    ],
    loveQuips: ['My heart does a little flip for you!', 'You make every day feel cozy.'],
  },
  dog: {
    id: 'dog',
    label: 'Puppy',
    avatar: 'av-dog',
    palette: {
      main: '#e7ab5f',
      accent: '#c48743',
      belly: '#fff1dc',
      inner: '#ffb6c1',
      nose: '#5b3a2a',
    },
    trait: 'Goofy & loyal',
    quips: [
      'Woof! Best farmer ever!',
      'I fetched you a smile!',
      'Can we play fetch later?',
      'Tail wags for you!',
    ],
    loveQuips: ['I saved you the biggest stick!', 'You are my happy place.'],
  },
  bunny: {
    id: 'bunny',
    label: 'Bunny',
    avatar: 'av-bunny',
    palette: {
      main: '#fff1de',
      accent: '#e8d2ba',
      belly: '#ffffff',
      inner: '#ffb6c8',
      nose: '#ff93a8',
    },
    trait: 'Gentle & bookish',
    quips: [
      '*nose wiggle* I like you!',
      'I found a four-leaf clover!',
      'Shall we read under the tree?',
      'Your hugs are so warm.',
    ],
    loveQuips: ['Every story is better with you in it.', 'My whiskers twitch when you smile.'],
  },
  pig: {
    id: 'pig',
    label: 'Piglet',
    avatar: 'av-pig',
    palette: {
      main: '#f7aabd',
      accent: '#e78ca3',
      belly: '#ffdbe4',
      inner: '#ff8faa',
      nose: '#ff89a1',
    },
    trait: 'Chatty & cheerful',
    quips: [
      'Oink! Got any snacks?',
      'I rolled in the best mud puddle!',
      'Let us have a picnic!',
      'You are bacon me blush!',
    ],
    loveQuips: ['You are my little truffle in a haystack.', 'Snuggle oink!'],
  },
  duck: {
    id: 'duck',
    label: 'Duckling',
    avatar: 'av-duck',
    palette: {
      main: '#ffdf6e',
      accent: '#f0b63e',
      belly: '#fff3c2',
      inner: '#ffb6c1',
      nose: '#ff9d3f',
      beak: '#ff9d3f',
    },
    trait: 'Bright & brave',
    quips: [
      'Quack! You are my favorite!',
      'The pond is perfect today!',
      'Let us waddle together!',
      'I quacked a little joke!',
    ],
    loveQuips: ['You make my feathers fluff up!', 'Together we can weather any pond.'],
  },
  fox: {
    id: 'fox',
    label: 'Fox',
    avatar: 'av-fox',
    palette: {
      main: '#ef8a4e',
      accent: '#c96432',
      belly: '#fff3e0',
      inner: '#ffb6c1',
      nose: '#4a3028',
    },
    trait: 'Clever & shy',
    quips: [
      'Hehe... do not tell anyone I like cuddles.',
      'I collected a shiny pebble for you.',
      'The sunset looks like marmalade.',
      'Stay close, okay?',
    ],
    loveQuips: ['You found the way into my shy heart.', 'I would share my last berry with you.'],
  },
};

// Roster of romanceable pet pals. Home = wandering anchor + radius.
export const PET_ROSTER = [
  {
    id: 'mochi',
    name: 'Mochi',
    species: 'cat',
    friendship: 45,
    home: { x: -4.2, z: 2.5, r: 2.3 },
    color: '#ff9db5',
  },
  {
    id: 'biscuit',
    name: 'Biscuit',
    species: 'dog',
    friendship: 60,
    home: { x: 1.2, z: -2.3, r: 2.4 },
    color: '#ffcf70',
  },
  {
    id: 'clover',
    name: 'Clover',
    species: 'bunny',
    friendship: 30,
    home: { x: -12.2, z: -2.6, r: 2.6 },
    color: '#9fdc9d',
  },
  {
    id: 'truffle',
    name: 'Truffle',
    species: 'pig',
    friendship: 50,
    home: { x: 10.4, z: 2.0, r: 2.5 },
    color: '#ffa7c2',
  },
  {
    id: 'pippin',
    name: 'Pippin',
    species: 'duck',
    friendship: 35,
    home: { x: -2.0, z: 6.8, r: 2.0 },
    color: '#ffe27a',
  },
  {
    id: 'juniper',
    name: 'Juniper',
    species: 'fox',
    friendship: 25,
    home: { x: 8.7, z: -8.2, r: 2.2 },
    color: '#ffb07f',
  },
];

export const BABY_NAMES = [
  'Poppy',
  'Peanut',
  'Pebble',
  'Honey',
  'Sprout',
  'Dumpling',
  'Waffle',
  'Pip',
  'Doodle',
  'Sugar',
  'Bean',
  'Biscuit',
  'Mochi',
  'Clover',
  'Pumpkin',
  'Petal',
  'Custard',
  'Noodle',
];

export const FIELD = {
  cols: 6,
  rows: 4,
  x0: 2.1,
  z0: 0.05,
  gap: 1.35,
};

export const QUESTS = [
  { id: 'tilled', group: 'FARM', label: 'Till a plot with the hoe' },
  { id: 'planted', group: 'FARM', label: 'Plant a seed' },
  { id: 'watered', group: 'FARM', label: 'Water a growing crop' },
  { id: 'harvested', group: 'FARM', label: 'Harvest a ripe crop' },
  { id: 'petted', group: 'LOVE', label: 'Pet one of your pals' },
  { id: 'fullHeart', group: 'LOVE', label: "Fill a pal's heart meter" },
  { id: 'coupled', group: 'LOVE', label: 'Match two sweethearts' },
  { id: 'wedding', group: 'LOVE', label: 'Hold a wedding under the arch' },
  { id: 'baby', group: 'LOVE', label: 'Welcome a baby into the family' },
];

export const QUICK_HELP = {
  farm: [
    'Pick the Hoe, then interact with a wild plot to till it.',
    'Plant seeds, water them, and watch three growth stages.',
    'Harvest ripe crops, then sell them at the Market for coins.',
  ],
  love: [
    'Pet pals and give them treats to fill their 4 hearts.',
    'Open Love, pick two full-heart singles, and match them.',
    'Plan a wedding for 30 coins, then welcome up to two babies.',
  ],
};
