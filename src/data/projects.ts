import type { ImageMetadata } from 'astro';
import homeCampusIcon from '../assets/icons/homecampus.webp';
import mechanicProIcon from '../assets/icons/mechanicpro.webp';
import sleepyIcon from '../assets/icons/sleepy.webp';
import streetFoodIcon from '../assets/icons/street-food.webp';
import xpFitIcon from '../assets/icons/xp-fit.webp';
import homeCampus from '../assets/student/homecampus.webp';
import mechanicPro from '../assets/student/mechanicpro.webp';
import sleepy from '../assets/student/sleepy.webp';
import streetFood from '../assets/student/street-food.webp';
import xpFit from '../assets/student/xp-fit.webp';

export interface Piece {
  /** Names the component in `src/components/pieces/`, and the screen for the buttons that open it. */
  piece: 'home' | 'trip' | 'checklist' | 'health' | 'around' | 'halal';
  name: string;
  /** Beside the name in the list. */
  brief: string;
  /** What it does, in a few words. */
  result: string;
  text: string;
  /** What to try. */
  hint: string;
  /** The hint while it shows the other state, by the visitor or by the demo. It can't say that anyone has tapped. */
  again?: string;
  /** The colour that fills the window while it's open. */
  tint: string;
}

/**
 * SoloSimple's main features. Each is rebuilt for the page with the app's own words, fares and times. They belong to one
 * app, so they share its colour, which goes from lime to green down the list. In the dark it's the app's own deep green.
 */
export const pieces: Piece[] = [
  {
    piece: 'home',
    name: 'Home',
    brief: 'Your next step',
    result: 'SoloSimple opens on the one thing to do next',
    text: 'The weather, the prayer times and the guides follow the day of the trip.',
    hint: 'Tap the date to jump to day 9.',
    again: 'Tap the date to go back.',
    tint: 'light-dark(#d6ef82, #2c8f5f)',
  },
  {
    piece: 'trip',
    name: 'Trip planning',
    brief: 'Day by day',
    result: '11 days, planned one at a time',
    text: 'Two dates and a few cities become a plan for each day, with the usual weather, travel days and room to rest.',
    hint: 'Pick a day.',
    tint: 'light-dark(#c5ea85, #2c8f66)',
  },
  {
    piece: 'checklist',
    name: 'Pre-trip checklist',
    brief: 'Before the airport',
    result: '32 things to do at home',
    text: 'Phone, papers, people and bag, sorted out before the airport.',
    hint: 'Tick a few, then pick another part.',
    tint: 'light-dark(#b2e38a, #2b8f6e)',
  },
  {
    piece: 'health',
    name: 'Health preparation',
    brief: 'Vaccines, medicines',
    result: '16 things to arrange and pack',
    text: 'What to ask a travel clinic and how early to go, then what to pack, from prescriptions to mosquito repellent.',
    hint: 'Tick a few, then try Medicines.',
    tint: 'light-dark(#9fdb92, #298f76)',
  },
  {
    piece: 'around',
    name: 'Getting around',
    brief: 'Metro and bus',
    result: '14 metro and bus lines, step by step',
    text: 'Each with the fare, the minutes, where to get on and off, and a sentence for the ticket counter.',
    hint: 'Slide along the line, then try a bus.',
    tint: 'light-dark(#8cd29c, #278e7f)',
  },
  {
    piece: 'halal',
    name: 'Halal and mosques',
    brief: 'Where to eat and pray',
    result: '77 places in 10 cities',
    text: 'Halal places to eat, mosques and prayer rooms, each with what we know about its status. Prayer times for every city.',
    hint: 'Change the city.',
    tint: 'light-dark(#7bc8a6, #268d88)',
  },
];

/** What holds SoloSimple up. */
export const facts = {
  stack: 'Flutter, Riverpod and go_router in the app, Dart and PostgreSQL on the server, and 1,500+ tests on every pull request.',
  keys: {
    title: '0 keys on my server',
    text: 'There’s no account. SoloSimple encrypts trips on the phone, with a key made from the restore code. Your note was sealed the same way, in this page, and wasn’t sent anywhere.',
  },
};

/** The note that's sealed until the visitor writes their own, with a restore code like the app's. */
export const example = { note: 'Passport copy is in the blue bag.', code: '7KQ2M-XC9TR-H4WPA-Z6E3B' };

const figma = (file: string) => `https://www.figma.com/design/${file}?node-id=0-1`;

export interface Project {
  name: string;
  year: number;
  text: string;
  /** Reads as one line with the result, and puts the project before those without one. */
  figure?: string;
  result?: string;
  stack: string;
  /** HomeCampus's own. The others never had one, so these are drawn for this page from what's on their screens. */
  icon: ImageMetadata;
  image: ImageMetadata;
  alt: string;
  /** The colour behind the phone. */
  tint: string;
  /** The design file, open to anyone with the link. */
  url: string;
}

/** Student work from before the first job, strongest evidence first. */
export const projects: Project[] = [
  {
    name: 'MechanicPro',
    year: 2023,
    text: 'Fair prices and honest advice for car repairs, designed with my university team.',
    figure: 'Gold Medal',
    result: 'and third prize, Virtual Asia Innovation Show 2023',
    stack: 'Figma prototype',
    icon: mechanicProIcon,
    image: mechanicPro,
    alt: 'The MechanicPro home screen, with repair services to choose from and workshops nearby.',
    tint: '#f2c73d',
    url: figma('6FbUBjuIb95UB2Ac6DywoR/MechanicPro'),
  },
  {
    name: 'HomeCampus',
    year: 2023,
    text: 'Finding, booking and paying for a rental house, with two-step sign-in and encrypted data. A university project.',
    stack: 'Flutter, Provider, Firebase',
    icon: homeCampusIcon,
    image: homeCampus,
    alt: 'The HomeCampus home screen, listing two houses for rent with their prices.',
    tint: '#a48bf0',
    url: figma('XEbBseXOFkiEknfTizAJte/HomeCampus'),
  },
  {
    name: 'Street Food',
    year: 2023,
    text: 'A guide to local street food. I ran surveys, interviews and usability tests, and changed the design to match.',
    stack: 'Figma prototype',
    icon: streetFoodIcon,
    image: streetFood,
    alt: 'The Street Food home screen, with a search field, kinds of food and popular dishes.',
    tint: '#ff7a52',
    url: figma('N0Ab7pUMWGmGrzqQnaF8ZF/Street-Food-Mobile-Application'),
  },
  {
    name: 'XP Fit',
    year: 2023,
    text: 'A fitness tracker and diet planner that makes a game of staying healthy, for city people with diabetes or high blood pressure.',
    stack: 'Figma',
    icon: xpFitIcon,
    image: xpFit,
    alt: 'The XP Fit home screen, with an avatar at level 23, heart rate, calories and quests to complete.',
    tint: '#c96f7d',
    url: figma('fNXvCrOQrNDYYn3hW4FncL/XP-Fit-App'),
  },
  {
    name: 'Sleepy',
    year: 2022,
    text: 'Music, reminders and a calendar for better sleep, guided by Don Norman’s design principles.',
    stack: 'Figma',
    icon: sleepyIcon,
    image: sleepy,
    alt: 'The Sleepy home screen, with the time to sleep, an alarm to set and a forest sound playing.',
    tint: '#7f8cf5',
    url: figma('6B0TJrhIFS5fwqZoDoIgt2/Sleepy-App'),
  },
];
