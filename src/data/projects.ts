import type { ImageMetadata } from 'astro';
import metro from '../assets/solosimple/metro.png';
import homeCampus from '../assets/student/homecampus.webp';
import mechanicPro from '../assets/student/mechanicpro.webp';
import sleepy from '../assets/student/sleepy.webp';
import streetFood from '../assets/student/street-food.webp';
import xpFit from '../assets/student/xp-fit.webp';

export interface Piece {
  /** Names the component in `src/components/pieces/` that works on the page. Without one, it's a picture. */
  piece?: 'street' | 'driver' | 'price' | 'phrase' | 'checkin';
  name: string;
  text: string;
  /** What to try. */
  hint?: string;
  image?: ImageMetadata;
  alt?: string;
  /** The colour behind the phone. */
  tint: string;
}

/** Moments from SoloSimple. The working ones are rebuilt for the page with the app's own words and rules. */
export const pieces: Piece[] = [
  {
    piece: 'street',
    name: 'Crossing the street',
    text: 'An animation of how traffic flows around someone who keeps walking, and five rules to follow. One of them, raising a hand, came from a traveler on Reddit.',
    hint: 'Be the white dot.',
    tint: '#9ccf6c',
  },
  {
    piece: 'driver',
    name: 'Meeting the driver',
    text: 'Four things to check before getting in, and what to ask in Vietnamese.',
    hint: 'Tick all four.',
    tint: '#4fae8b',
  },
  {
    piece: 'price',
    name: 'Checking a price',
    text: 'Enter what you were quoted and see how it compares with the usual range.',
    hint: 'Slide the quote up.',
    tint: '#e6b04c',
  },
  {
    piece: 'phrase',
    name: 'Asking in Vietnamese',
    text: 'Phrases large enough to hold up to someone. The app also says them aloud, at two speeds.',
    hint: 'Pick a sentence.',
    tint: '#62b5dc',
  },
  {
    piece: 'checkin',
    name: 'Going out at night',
    text: 'Set a time to check in by, and choose a trusted contact.',
    hint: 'Pick a time.',
    tint: '#7d78e8',
  },
  {
    name: 'Riding the metro',
    text: 'One instruction at a time, with a sentence to show at the ticket counter.',
    image: metro,
    alt: 'Metro directions to Bến Thành station with a Vietnamese phrase for buying a ticket.',
    tint: '#c3dc63',
  },
];

export interface Message {
  via: string;
  /** The contact's clock when it arrives. */
  time: string;
  title?: string;
  text: string;
  /** Nothing was ever sent this way. */
  never?: true;
}

export interface Step {
  title: string;
  text: string;
  outcome?: string;
  /** What reaches the trusted contact. The words are what SoloSimple's server sends. */
  message: Message;
}

const missed = 'Aisyah planned to confirm they were safe by 00:00 on 8 Dec (UTC+7) and hasn’t yet. Please try to reach them.';

/** How the check-in alert found its way to a phone. From the server's decision records 0002 and 0003. */
export const attempts: Step[] = [
  {
    title: 'Text message',
    text: 'It costs money every time, and the free trials wouldn’t verify my number.',
    outcome: 'Dropped',
    message: { via: 'Text message', time: '00:10', text: 'Nothing arrives.', never: true },
  },
  {
    title: 'Email',
    text: 'Free, so it came first. But people see email late, and it can land in spam.',
    outcome: 'Kept as a second way',
    message: { via: 'Email', time: '00:10', title: 'Aisyah hasn’t checked in', text: missed },
  },
  {
    title: 'Telegram',
    text: 'Free, and it arrives like a text. The contact taps one link, once.',
    outcome: 'Added a day later',
    message: { via: 'Telegram', time: '00:10', title: 'SoloSimple', text: missed },
  },
];

/** The rule that held through every attempt. */
export const rule: Step = {
  title: 'Never fail quietly',
  text: 'That rule held all the way. If no alert can go out, the app says so, instead of letting the traveler believe someone will be told. And when they’re safe, the contact hears that too.',
  message: { via: 'Telegram', time: '00:24', title: 'SoloSimple', text: 'Aisyah has now confirmed they’re safe.' },
};

export interface Fact {
  figure: string;
  /** A small sign after the figure. */
  sign?: string;
  title: string;
  text: string;
  /** The same words from the app in each language. */
  spoken?: { lang: string; words: string }[];
}

/** What holds SoloSimple up. The figure and the title read as one line. */
export const facts: Fact[] = [
  {
    figure: '0',
    title: 'bars of signal needed',
    text: 'Guides, prices and phrases ship inside the app as a content pack. The server can publish a newer pack without an app release.',
  },
  {
    figure: '0',
    title: 'keys on my server',
    text: 'Trips are encrypted on the phone with a key made from the traveler’s restore code. There’s no account, and the server only stores sealed bytes.',
  },
  {
    figure: '1,500',
    sign: '+',
    title: 'tests on every pull request',
    text: 'One of them checks the architecture itself, so a layer can’t import what it shouldn’t.',
  },
  {
    figure: '2',
    title: 'languages',
    text: 'English and Bahasa Melayu, with halal food, mosques and prayer times for travelers who want them.',
    spoken: [
      { lang: 'en', words: 'They’ll go around you.' },
      { lang: 'ms', words: 'Mereka akan mengelak.' },
    ],
  },
];

export interface Project {
  name: string;
  year: number;
  text: string;
  award?: string;
  /** The award in two words, for the list. */
  prize?: string;
  stack: string;
  image: ImageMetadata;
  alt: string;
  /** The colour behind the phone. */
  tint: string;
}

/** Student work from before the first job, strongest evidence first. */
export const projects: Project[] = [
  {
    name: 'MechanicPro',
    year: 2023,
    text: 'Fair prices and honest advice for car repairs, designed with my university team.',
    prize: 'Gold medal',
    award: 'Gold Medal and third prize, Virtual Asia Innovation Show 2023',
    stack: 'Figma prototype',
    image: mechanicPro,
    alt: 'The MechanicPro home screen, with repair services to choose from and workshops nearby.',
    tint: '#f2c73d',
  },
  {
    name: 'HomeCampus',
    year: 2023,
    text: 'Finding, booking and paying for a rental house, with two-step sign-in and encrypted data. A university project.',
    stack: 'Flutter, Provider, Firebase',
    image: homeCampus,
    alt: 'The HomeCampus home screen, listing two houses for rent with their prices.',
    tint: '#a48bf0',
  },
  {
    name: 'Street Food',
    year: 2023,
    text: 'A guide to local street food. I ran surveys, interviews and usability tests, and changed the design to match.',
    stack: 'Figma prototype',
    image: streetFood,
    alt: 'The Street Food home screen, with a search field, kinds of food and popular dishes.',
    tint: '#ff7a52',
  },
  {
    name: 'XP Fit',
    year: 2023,
    text: 'A fitness tracker and diet planner that makes a game of staying healthy, for city people with diabetes or high blood pressure.',
    stack: 'Figma',
    image: xpFit,
    alt: 'The XP Fit home screen, with a level and four quests to complete.',
    tint: '#c96f7d',
  },
  {
    name: 'Sleepy',
    year: 2022,
    text: 'Music, reminders and a calendar for better sleep, guided by Don Norman’s design principles.',
    stack: 'Figma',
    image: sleepy,
    alt: 'The Sleepy welcome screen: a night sky with gold stars and a crescent moon.',
    tint: '#7f8cf5',
  },
];
