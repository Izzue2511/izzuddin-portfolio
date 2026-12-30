import type { ImageMetadata } from 'astro';
import checkIn from '../assets/solosimple/check-in.png';
import driver from '../assets/solosimple/driver.png';
import metro from '../assets/solosimple/metro.png';
import phrase from '../assets/solosimple/phrase.png';
import price from '../assets/solosimple/price.png';
import street from '../assets/solosimple/street.png';

export interface Moment {
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
}

/**
 * The SoloSimple screens. Crossing the street comes first because the page has just explained it;
 * the rest follow a traveler's first day.
 */
export const moments: Moment[] = [
  {
    title: 'Crossing the street',
    text: 'An animation of how traffic flows around you, and five rules to follow.',
    image: street,
    alt: 'A drawing of a busy road above five rules for crossing it.',
  },
  {
    title: 'Meeting the driver',
    text: 'Four things to check before getting in, and what to ask in Vietnamese.',
    image: driver,
    alt: 'A checklist titled “Match all four before you get in”: plate, face, car and name.',
  },
  {
    title: 'Riding the metro',
    text: 'One instruction at a time, with a sentence to show at the ticket counter.',
    image: metro,
    alt: 'Metro directions to Bến Thành station with a Vietnamese phrase for buying a ticket.',
  },
  {
    title: 'Checking a price',
    text: 'Enter what you were quoted and see how it compares with the usual range.',
    image: price,
    alt: 'A price result: 180,000 VND for a cyclo ride, marked as a fair range.',
  },
  {
    title: 'Asking in Vietnamese',
    text: 'Phrases large enough to hold up to someone, with audio at two speeds.',
    image: phrase,
    alt: 'A large Vietnamese phrase asking someone to write down the price.',
  },
  {
    title: 'Going out at night',
    text: 'Set a time to check in by, and choose a trusted contact.',
    image: checkIn,
    alt: 'A check-in timer set to midnight, with a button to add a trusted contact.',
  },
];

/** What holds SoloSimple up. The figure and the title read as one line. */
export const facts = [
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
    figure: '1,500+',
    title: 'tests on every pull request',
    text: 'One of them checks the architecture itself, so a layer can’t import what it shouldn’t.',
  },
  {
    figure: '2',
    title: 'languages',
    text: 'English and Bahasa Melayu, with halal food, mosques and prayer times for travelers who want them.',
  },
];

export interface Project {
  name: string;
  year: number;
  text: string;
  award?: string;
  stack: string;
  url?: string;
}

/** Student work from before the first job, strongest evidence first. */
export const projects: Project[] = [
  {
    name: 'MechanicPro',
    year: 2023,
    text: 'Fair prices and honest advice for car repairs, designed with my university team.',
    award: 'Gold Medal and third prize, Virtual Asia Innovation Show 2023',
    stack: 'Figma prototype',
  },
  {
    name: 'HomeCampus',
    year: 2023,
    text: 'Finding, booking and paying for a rental house, with two-step sign-in and encrypted data. A university project.',
    stack: 'Flutter, Provider, Firebase',
  },
  {
    name: 'Street Food',
    year: 2023,
    text: 'A guide to local street food. I ran surveys, interviews and usability tests, and changed the design to match.',
    stack: 'Figma prototype',
  },
  {
    name: 'XP Fit',
    year: 2023,
    text: 'A fitness tracker and diet planner that makes a game of staying healthy, for city people with diabetes or high blood pressure.',
    stack: 'Figma',
  },
  {
    name: 'Sleepy',
    year: 2022,
    text: 'Music, reminders and a calendar for better sleep, guided by Don Norman’s design principles.',
    stack: 'Figma',
  },
];
