import type { ImageMetadata } from 'astro';
import appleBabyHouse from '../assets/work/apple-baby-house.png';
import hupSoon from '../assets/work/hup-soon-my.png';
import maju from '../assets/work/maju-home-improvement.png';
import petsmore from '../assets/work/petsmore-my.png';

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export interface Shop {
  name: string;
  /** The number to show large, if there is one. It reads as one line with the result. */
  figure?: string;
  /** A result, or what changed. */
  result: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  /** The shop's colour, and the colour of the lettering on it. */
  color: string;
  lettering: string;
  url?: string;
  /** Google Play's own rounded count, checked on 31 December 2026. */
  downloads?: string;
}

/** Apps for retailers, built at Xeersoft. Results are from Izzuddin's own work record. */
export const shops: Shop[] = [
  {
    name: 'Petsmore',
    figure: '18%',
    result: 'more renewals',
    text: 'I built the membership system, which upgrades and renews by itself, and the QR codes members redeem in store.',
    image: petsmore,
    alt: 'A Petsmore membership card with a QR code and barcode to scan in store.',
    color: '#ff5a3c',
    lettering: '#1d1218',
    url: play('com.xeersoft.petsmore'),
    downloads: '10,000+',
  },
  {
    name: 'Hup Soon',
    figure: '25%',
    result: 'more daily users',
    text: 'I built daily check-in coins and a place to spend them, then bulk-buy offers, live delivery tracking and e‑wallet payment.',
    image: hupSoon,
    alt: 'A list of Hup Soon vouchers, each with a button to claim it.',
    color: '#d3221c',
    lettering: '#ffffff',
  },
  {
    name: 'Maju Home',
    figure: '40%',
    result: 'fewer data errors',
    text: 'I fixed how the app saves customer details, connected it to e‑invoicing, and built a search for finding the right tradesperson.',
    image: maju,
    alt: 'A Maju Home Improvement purchase history with an e-invoice button on every receipt.',
    color: '#2f3338',
    lettering: '#ffffff',
    url: play('com.xeersoft.kimheng'),
    downloads: '1,000+',
  },
  {
    name: 'Apple Baby House',
    result: 'Browse before you join',
    text: 'I added a guest login so parents can look around first, and made sure orders paid fully by voucher go through correctly.',
    image: appleBabyHouse,
    alt: 'The Apple Baby House login screen, decorated for Hari Raya.',
    color: '#5bd06f',
    lettering: '#1d1218',
    url: play('com.xeersoft.applebaby'),
    downloads: '10,000+',
  },
];

export interface WorkApp {
  name: string;
  text: string;
  employer: string;
  year: string;
  url?: string;
}

export const workApps: WorkApp[] = [
  {
    name: 'Zetrix Wallet+',
    text: 'A crypto wallet for the Zetrix, Ethereum and Astron blockchains.',
    employer: 'ZETRIX',
    year: 'Now',
  },
  {
    name: 'XiClock',
    text: 'Staff attendance. I designed and built sign-in, the monthly record each person sees, and the admin side for phone and web.',
    employer: 'Xeersoft',
    year: '2024–25',
  },
  {
    name: 'XiMobile',
    text: 'Sales reports for managers. I built the reporting, then fixed sessions and loading so it crashed 20% less.',
    employer: 'Xeersoft',
    year: '2023–24',
    url: play('com.xeersoft.ximobile'),
  },
  {
    name: 'Stock Operation',
    text: 'Receiving and moving stock by scanning codes. I built the transfer and receiving steps, and improved scanning on iPhones.',
    employer: 'Xeersoft',
    year: '2023–24',
    url: play('com.xeersoft.stocktake'),
  },
  {
    name: 'E-Leave',
    text: 'Leave requests. I fixed half-day leave and an approval page that opened blank.',
    employer: 'Xeersoft',
    year: '2023–24',
    url: play('com.xeersoft.leavesystem'),
  },
];

export const history = [
  { year: 'Now', what: 'ZETRIX', detail: 'Mobile app developer, since February 2026' },
  { year: '2024–25', what: 'Xeersoft', detail: 'Mobile app developer, April 2024 to November 2025' },
  { year: '2023–24', what: 'Xeersoft', detail: 'Intern, September 2023 to February 2024' },
  { year: '2024', what: 'Universiti Teknologi MARA', detail: 'Degree in information systems engineering' },
  { year: '2020', what: 'Universiti Teknologi MARA', detail: 'Diploma in mechanical engineering' },
  { year: '2023–26', what: '18 certificates', detail: 'Meta, Google and MyDIGITAL: Kotlin, Android, UX design and project management' },
];
