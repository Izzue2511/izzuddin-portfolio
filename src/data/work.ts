import type { ImageMetadata } from 'astro';
import appleBabyHouseIcon from '../assets/icons/apple-baby-house.webp';
import eLeaveIcon from '../assets/icons/e-leave.webp';
import hupSoonIcon from '../assets/icons/hup-soon.webp';
import majuHomeIcon from '../assets/icons/maju-home.webp';
import petsmoreIcon from '../assets/icons/petsmore.webp';
import stockOperationIcon from '../assets/icons/stock-operation.webp';
import xiClockIcon from '../assets/icons/xiclock.webp';
import xiMobileIcon from '../assets/icons/ximobile.webp';
import zetrixWalletIcon from '../assets/icons/zetrix-wallet.webp';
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
  /** In the main list. The others are further down the page. */
  lead?: true;
  /** Izzuddin's own design too. Such an app is the first under "More apps". */
  designed?: true;
  year: string;
  employer: string;
  /** Under "More apps", a measured number or a few words that open the line with the result. Never an estimate. */
  figure?: string;
  /** A result, or what changed. */
  result?: string;
  /** In the main list: where a number comes from, or what the screen shows, for anyone who wonders. */
  source?: string;
  text: string;
  /** In the main list: the parts Izzuddin built, one on a line. */
  built?: string[];
  /** What to try on the screen, if a part of it works. */
  hint?: string;
  icon: ImageMetadata;
  image: ImageMetadata;
  alt: string;
  /** The top of the screen is light, so the clock on it has to be dark. */
  lightTop?: true;
  /** The colour behind the phone. */
  tint: string;
  url?: string;
  /** Google Play's own rounded count, checked on 1 January 2027. */
  downloads?: string;
}

/**
 * Apps from paid work, those in the main list first. Results are from Izzuddin's own work record. The numbers for Maju
 * Home and XiMobile are estimates read from graphs in Google Play Console, so they stay in the text and say so.
 */
export const workApps: WorkApp[] = [
  {
    name: 'Zetrix Wallet+',
    lead: true,
    year: 'Now',
    employer: 'ZETRIX',
    result: 'The chat between wallets',
    text: 'One wallet for Zetrix, Ethereum and Astron. I built its chat, where people message each other from their wallets. It’s the app I work on today.',
    source: 'The screen is from a test build, with test accounts and test chats.',
    icon: zetrixWalletIcon,
    image: zetrixWallet,
    alt: 'The Zetrix Wallet+ chat screen: a search by name or wallet address, and a list of test chats.',
    lightTop: true,
    tint: '#e4558c',
    url: play('com.zetrix.wallet.v3'),
    downloads: '100+',
  },
  {
    name: 'Petsmore',
    lead: true,
    year: '2024–25',
    employer: 'Xeersoft',
    result: 'Memberships that renew themselves',
    text: 'I built the membership system, with several types of membership.',
    built: ['Automatic upgrades and renewals', 'QR codes to redeem in store', 'A warning when a code times out'],
    icon: petsmoreIcon,
    image: petsmore,
    alt: 'A Petsmore membership card with a QR code and a barcode to scan in store.',
    tint: '#ff6a4a',
    url: play('com.xeersoft.petsmore'),
    downloads: '10,000+',
  },
  {
    name: 'Hup Soon',
    year: '2024–25',
    employer: 'Xeersoft',
    text: 'I built bulk-buy offers, live delivery tracking and e‑wallet payment.',
    icon: hupSoonIcon,
    image: hupSoon,
    alt: 'A Hup Soon account, with orders to pay, receive and review, vouchers and reward points.',
    tint: '#f7a21e',
    url: play('com.xeersoft.hupsoonecommerce'),
    downloads: '10,000+',
  },
  {
    name: 'Maju Home',
    year: '2024–25',
    employer: 'Xeersoft',
    result: 'About 40% fewer data errors, by my own estimate',
    text: 'I fixed how the app saves customer details, connected it to e‑invoicing, and built a search for finding the right tradesperson.',
    icon: majuHomeIcon,
    image: majuHome,
    alt: 'The Maju Home directory of tradespeople, with filters for city, state and occupation.',
    lightTop: true,
    tint: '#9aa3ad',
    url: play('com.xeersoft.kimheng'),
    downloads: '1,000+',
  },
  {
    name: 'XiClock',
    designed: true,
    year: '2024–25',
    employer: 'Xeersoft',
    figure: 'Phone and web',
    text: 'Staff attendance. I designed and built sign-in, the monthly record each person sees, and the admin side for phone and web.',
    hint: 'Tap Clock In.',
    icon: xiClockIcon,
    image: xiClock,
    alt: 'The XiClock home screen: a clock-in button, then the last three days with the hours worked.',
    lightTop: true,
    tint: 'light-dark(#ffb347, #1e5aa0)',
    url: play('com.xeersoft.xiclock'),
    downloads: '500+',
  },
  {
    name: 'XiMobile',
    lead: true,
    year: '2023–24',
    employer: 'Xeersoft',
    result: 'Fewer crashes',
    source: 'About 20% fewer, by my own estimate from the graph of bug reports in Google Play Console.',
    text: 'Sales reports for managers, by week and by company. The sales on the screen are sample figures.',
    built: ['The reports and their charts', 'Fixes for sessions and loading'],
    icon: xiMobileIcon,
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
    figure: '10,000+',
    result: 'downloads on Google Play',
    text: 'I added a guest login so parents can look around first, and made sure orders paid fully by voucher go through correctly.',
    icon: appleBabyHouseIcon,
    image: appleBabyHouse,
    alt: 'The Apple Baby House home screen, with a search field and categories such as baby food, bath care and clothing.',
    lightTop: true,
    tint: '#64cf6f',
    url: play('com.xeersoft.applebaby'),
    downloads: '10,000+',
  },
  {
    name: 'Stock Operation',
    year: '2023–24',
    employer: 'Xeersoft',
    text: 'Receiving and moving stock by scanning codes. I built the transfer and receiving steps, and improved scanning on iPhones.',
    icon: stockOperationIcon,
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
    icon: eLeaveIcon,
    image: eLeave,
    alt: 'An E-Leave request form with dates, half-day choice and a reason.',
    lightTop: true,
    tint: '#ff7d45',
    url: play('com.xeersoft.leavesystem'),
    downloads: '1,000+',
  },
];

export const history = [
  { year: 'Now', what: 'ZETRIX', detail: 'Mobile app developer, since February 2026' },
  { year: '2023–26', what: '18 certificates', detail: 'Kotlin, Android, UX design and project management, from Meta, Google and MyDIGITAL' },
  { year: '2023–25', what: 'Xeersoft', detail: 'Intern from September 2023, then developer from April 2024 to November 2025' },
  { year: '2024', what: 'Universiti Teknologi MARA', detail: 'Degree in information systems engineering' },
  { year: '2020', what: 'Universiti Teknologi MARA', detail: 'Diploma in mechanical engineering' },
];
