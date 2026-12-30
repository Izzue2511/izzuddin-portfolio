import type { ImageMetadata } from 'astro';
import appleBabyHouse from '../assets/work/apple-baby-house.webp';
import eLeave from '../assets/work/e-leave.webp';
import hupSoon from '../assets/work/hup-soon.webp';
import majuHome from '../assets/work/maju-home.webp';
import petsmore from '../assets/work/petsmore.webp';
import stockOperation from '../assets/work/stock-operation.webp';
import xiClock from '../assets/work/xiclock.webp';
import xiMobile from '../assets/work/ximobile.webp';
import zetrixWallet from '../assets/work/zetrix-wallet.webp';

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export interface WorkApp {
  name: string;
  year: string;
  employer: string;
  /** The number to show large, if there is one. It reads as one line with the result. */
  figure?: string;
  /** A result, or what changed. */
  result?: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  /** The colour behind the phone. */
  tint: string;
  url?: string;
  /** Google Play's own rounded count, checked on 31 December 2026. */
  downloads?: string;
}

/** Apps from paid work, strongest evidence first after the current one. Results are from Izzuddin's own work record. */
export const workApps: WorkApp[] = [
  {
    name: 'Zetrix Wallet+',
    year: 'Now',
    employer: 'ZETRIX',
    text: 'A crypto wallet for the Zetrix, Ethereum and Astron blockchains. It’s what I work on today.',
    image: zetrixWallet,
    alt: 'The Zetrix Wallet+ home screen with a balance and a list of test assets.',
    tint: '#e4558c',
  },
  {
    name: 'Petsmore',
    year: '2024–25',
    employer: 'Xeersoft',
    figure: '18%',
    result: 'more renewals',
    text: 'I built the membership system, which upgrades and renews by itself, and the QR codes members redeem in store.',
    image: petsmore,
    alt: 'A Petsmore membership card with a QR code and barcode to scan in store.',
    tint: '#ff6a4a',
    url: play('com.xeersoft.petsmore'),
    downloads: '10,000+',
  },
  {
    name: 'Hup Soon',
    year: '2024–25',
    employer: 'Xeersoft',
    figure: '25%',
    result: 'more daily users',
    text: 'I built daily check-in coins and a place to spend them, then bulk-buy offers, live delivery tracking and e‑wallet payment.',
    image: hupSoon,
    alt: 'A list of Hup Soon vouchers, each with a button to claim it.',
    tint: '#f7a21e',
  },
  {
    name: 'Maju Home',
    year: '2024–25',
    employer: 'Xeersoft',
    figure: '40%',
    result: 'fewer data errors',
    text: 'I fixed how the app saves customer details, connected it to e‑invoicing, and built a search for finding the right tradesperson.',
    image: majuHome,
    alt: 'A Maju Home Improvement purchase history with an e-invoice button on every receipt.',
    tint: '#9aa3ad',
    url: play('com.xeersoft.kimheng'),
    downloads: '1,000+',
  },
  {
    name: 'XiClock',
    year: '2024–25',
    employer: 'Xeersoft',
    text: 'Staff attendance. I designed and built sign-in, the monthly record each person sees, and the admin side for phone and web.',
    image: xiClock,
    alt: 'The XiClock home screen with a clock-in button and a week of attendance.',
    tint: '#ffb347',
  },
  {
    name: 'XiMobile',
    year: '2023–24',
    employer: 'Xeersoft',
    figure: '20%',
    result: 'fewer crashes',
    text: 'Sales reports for managers. I built the reporting, then fixed how the app handles sessions and loading.',
    image: xiMobile,
    alt: 'A weekly XiMobile sales report with totals for each week.',
    tint: '#6f8bff',
    url: play('com.xeersoft.ximobile'),
    downloads: '100+',
  },
  {
    name: 'Apple Baby House',
    year: '2023–24',
    employer: 'Xeersoft',
    result: 'Browse before you join',
    text: 'I added a guest login so parents can look around first, and made sure orders paid fully by voucher go through correctly.',
    image: appleBabyHouse,
    alt: 'The Apple Baby House login screen, decorated for Hari Raya.',
    tint: '#64cf6f',
    url: play('com.xeersoft.applebaby'),
    downloads: '10,000+',
  },
  {
    name: 'Stock Operation',
    year: '2023–24',
    employer: 'Xeersoft',
    text: 'Receiving and moving stock by scanning codes. I built the transfer and receiving steps, and improved scanning on iPhones.',
    image: stockOperation,
    alt: 'A Stock Operation screen for receiving goods, with a scan button and quantities.',
    tint: '#5a83d6',
    url: play('com.xeersoft.stocktake'),
    downloads: '500+',
  },
  {
    name: 'E-Leave',
    year: '2023–24',
    employer: 'Xeersoft',
    text: 'Leave requests. I fixed half-day leave and an approval page that opened blank.',
    image: eLeave,
    alt: 'An E-Leave request form with dates, half-day choice and a reason.',
    tint: '#ff7d45',
    url: play('com.xeersoft.leavesystem'),
    downloads: '1,000+',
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
