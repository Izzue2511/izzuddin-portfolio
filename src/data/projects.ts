import type { ImageMetadata } from 'astro';
import homeCampus from '../assets/student/homecampus.webp';
import mechanicPro from '../assets/student/mechanicpro.webp';
import sleepy from '../assets/student/sleepy.webp';
import streetFood from '../assets/student/street-food.webp';
import xpFit from '../assets/student/xp-fit.webp';

export interface Piece {
  /** Names the component in `src/components/pieces/`, and the screen for the buttons that open it. */
  piece: 'home' | 'trip' | 'checklist' | 'health' | 'around' | 'halal';
  name: string;
  /** Under the name in the list. */
  brief: string;
  text: string;
  /** What to try. */
  hint: string;
  /** The hint once they have tried it. */
  again?: string;
  /** The colour behind the phone. */
  tint: string;
}

/** SoloSimple's main features. Each is rebuilt for the page with the app's own words, fares and times. */
export const pieces: Piece[] = [
  {
    piece: 'home',
    name: 'Home',
    brief: 'Your next step, every day',
    text: 'It opens on the one thing to do next. The weather, the prayer times and the guides follow the day of the trip.',
    hint: 'Tap the date to jump to day 9.',
    again: 'Tap the date again to go back.',
    tint: '#e6b04c',
  },
  {
    piece: 'trip',
    name: 'Trip planning',
    brief: '11 days, one at a time',
    text: 'It turns dates and cities into a plan for each day, with the usual weather, travel days and room to rest.',
    hint: 'Pick a day.',
    tint: '#4fae8b',
  },
  {
    piece: 'checklist',
    name: 'Pre-trip checklist',
    brief: '32 things to do at home',
    text: 'Phone, papers, people and bag, sorted out before the airport.',
    hint: 'Tick a few, then pick another part.',
    tint: '#62b5dc',
  },
  {
    piece: 'health',
    name: 'Health preparation',
    brief: 'Vaccines, medicines, what to say',
    text: 'What to ask a clinic, what to pack, and what to show a pharmacist in Vietnamese if you feel unwell.',
    hint: 'Try “Feeling unwell?”',
    tint: '#ee8e74',
  },
  {
    piece: 'around',
    name: 'Getting around',
    brief: 'Metro and bus, step by step',
    text: 'The metro and 11 bus routes, with the fare, the minutes, each step and a sentence for the ticket counter.',
    hint: 'Slide along the line, then try a bus.',
    tint: '#c3dc63',
  },
  {
    piece: 'halal',
    name: 'Halal and mosques',
    brief: '77 places in 10 cities',
    text: 'Halal places to eat, mosques and prayer rooms, each with what we know about its status. Prayer times for every city.',
    hint: 'Change the city.',
    tint: '#7d78e8',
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
  title: string;
  text: string;
  /** The same words from the app in each language. */
  spoken?: { lang: string; words: string }[];
}

/** What holds SoloSimple up. Each one is shown as well as told. */
export const facts = {
  keys: {
    title: '0 keys on my server',
    text: 'There’s no account. SoloSimple encrypts trips on the phone, with a key made from the restore code. Your note was sealed the same way, in this page, and wasn’t sent anywhere.',
  },
  languages: {
    title: '2 languages',
    text: 'English and Bahasa Melayu. One rule for crossing the street, raising a hand, came from a traveler on Reddit.',
    spoken: [
      { lang: 'en', words: 'They’ll go around you.' },
      { lang: 'ms', words: 'Mereka akan mengelak.' },
    ],
  },
  tests: {
    title: '1,500+ tests on every pull request',
    text: 'The large orange one checks the architecture itself, so a layer can’t import what it shouldn’t.',
  },
  signal: {
    title: '0 bars of signal needed',
    text: 'Guides, prices and phrases ship inside the app. The server can publish newer ones without an app release.',
  },
} satisfies Record<string, Fact>;

/** The note that's sealed until the visitor writes their own, with a restore code like the app's. */
export const example = { note: 'Passport copy is in the blue bag.', code: '7KQ2M-XC9TR-H4WPA-Z6E3B' };

export interface Project {
  name: string;
  year: number;
  text: string;
  /** What to show large. It reads as one line with the result, and puts the project with the large ones. */
  figure?: string;
  result?: string;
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
    figure: 'Gold Medal',
    result: 'and third prize, Virtual Asia Innovation Show 2023',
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
    alt: 'The XP Fit home screen, with an avatar at level 23, heart rate, calories and quests to complete.',
    tint: '#c96f7d',
  },
  {
    name: 'Sleepy',
    year: 2022,
    text: 'Music, reminders and a calendar for better sleep, guided by Don Norman’s design principles.',
    stack: 'Figma',
    image: sleepy,
    alt: 'The Sleepy home screen, with the time to sleep, an alarm to set and a forest sound playing.',
    tint: '#7f8cf5',
  },
];
