/**
 * The example trip on SoloSimple's screens: Hanoi, Hoi An and Saigon, 14 to 24 December 2026.
 * Every word, fare, time and place comes from the app and its content pack.
 */

export type Sky = 'haze' | 'rain' | 'sun';

export interface City {
  name: string;
  nights: number;
  dates: string;
  sky: Sky;
  high: number;
  low: number;
  days: Day[];
}

export interface Day {
  /** 1 to 11. */
  number: number;
  weekday: string;
  date: number;
  kind?: 'Travel day' | 'Free day';
  title: string;
  text?: string;
}

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** Day 1 is Monday 14 December. */
const day = (number: number, title: string, text?: string, kind?: Day['kind']): Day => ({
  number,
  weekday: weekdays[(number - 1) % 7],
  date: 13 + number,
  kind,
  title,
  text,
});

export const cities: City[] = [
  {
    name: 'Hanoi',
    nights: 4,
    dates: '14–17 Dec',
    sky: 'haze',
    high: 22,
    low: 15,
    days: [
      day(1, 'Land, settle in, take it easy', undefined, 'Travel day'),
      day(2, 'Walk the Old Quarter early', 'Before the heat and the scooters'),
      day(3, 'Lakes, temples and coffee', 'Hoan Kiem, Tran Quoc Pagoda, egg coffee'),
      day(4, 'Leave today open', 'Sleep in. See what feels good.', 'Free day'),
    ],
  },
  {
    name: 'Hoi An',
    nights: 4,
    dates: '18–21 Dec',
    sky: 'rain',
    high: 25,
    low: 20,
    days: [
      day(5, 'On to Hoi An', undefined, 'Travel day'),
      day(6, 'Old town at lantern time', 'Walk in the evening, when it’s cooler'),
      day(7, 'Bike to An Bang beach', 'Flat ride · about 20 minutes'),
      day(8, 'Explore at your own pace', undefined, 'Free day'),
    ],
  },
  {
    name: 'Saigon',
    nights: 2,
    dates: '22–24 Dec',
    sky: 'sun',
    high: 32,
    low: 24,
    days: [
      day(9, 'On to Ho Chi Minh City', undefined, 'Travel day'),
      day(10, 'District 1 on foot', 'Post office, cathedral, a market lunch'),
      day(11, 'Head home, no rush', undefined, 'Travel day'),
    ],
  },
];

export interface Task {
  title: string;
  text?: string;
}

/** The checklist before the trip has 32 things to do. These 16 and the 16 for health are all of them. */
export const checklist: { name: string; tasks: Task[] }[] = [
  {
    name: 'Phone',
    tasks: [
      { title: 'Install Grab, add a card, test login', text: 'Xanh SM or Be as a backup' },
      { title: 'Buy your eSIM', text: 'Activate it only after landing' },
      { title: 'Download what works offline', text: 'Maps, Vietnamese, this guide' },
    ],
  },
  {
    name: 'Papers',
    tasks: [
      { title: 'Vietnam pre-arrival form', text: 'Free on .gov.vn, in the 3 days before you land' },
      { title: 'Print your e-visa twice', text: 'Only if you need one. Colour copies.' },
      { title: 'Photo of your passport in your phone', text: 'Some places accept a copy' },
      { title: 'Save your hotel address', text: 'Show it to any driver' },
      { title: 'Travel insurance', text: 'Medical, evacuation, theft. Motorbike only with a licence.' },
    ],
  },
  {
    name: 'People',
    tasks: [
      { title: 'Choose a trusted contact', text: 'They get your check-ins' },
      { title: 'Share your plan with family', text: 'Dates, cities, hotel' },
    ],
  },
  {
    name: 'Bag',
    tasks: [
      { title: 'Cards ready for abroad' },
      { title: 'A small US$ backup', text: 'For emergencies only' },
      { title: 'Cross-body bag with a zip', text: 'Worn on the wall side' },
      { title: 'Pack clothes for your days and weather' },
      { title: 'Pocket tissues and sanitiser' },
      { title: 'Portable bidet' },
    ],
  },
];

export const health: { name: string; tasks: Task[] }[] = [
  {
    name: 'Health',
    tasks: [
      { title: 'Travel clinic, 4–8 weeks before', text: 'Routine vaccines up to date. Ask about the others.' },
      { title: 'Malaria tablets? Ask with your route', text: 'Cities and the main tourist areas are low risk' },
      { title: 'Save your insurer’s 24/7 help number', text: 'Check the policy covers hospital stays' },
      { title: 'Medical ID on your phone', text: 'Allergies, medicines and blood type, on the lock screen' },
      { title: 'Allergies? Save the Vietnamese card', text: 'Ready to show at restaurants and pharmacies' },
      { title: 'Know the health basics', text: 'When to see a doctor, and symptom cards in Vietnamese' },
    ],
  },
  {
    name: 'Medicines',
    tasks: [
      { title: 'Your medicines, plus a few days extra' },
      { title: 'Prescription and a doctor’s letter' },
      { title: 'Strong painkillers, ADHD, sleep or anxiety medicines?', text: 'Controlled in Vietnam: declare them at customs' },
      { title: 'A small first-aid kit' },
      { title: 'Food poisoning medicines' },
      { title: 'Motion-sickness tablets' },
      { title: 'Mosquito repellent' },
      { title: 'Sunscreen, a hat and sunglasses' },
      { title: 'Spare glasses or contact lenses' },
      { title: 'Period products and contraception' },
    ],
  },
];

/** Large enough to hold up to someone. */
export const symptoms = [
  { vi: 'Em cần bác sĩ.', en: 'I need a doctor.' },
  { vi: 'Em bị sốt.', en: 'I have a fever.' },
  { vi: 'Em bị đau bụng.', en: 'I have a stomach ache.' },
  { vi: 'Em bị chóng mặt.', en: 'I feel dizzy.' },
  { vi: 'Nhà thuốc ở đâu?', en: 'Where is a pharmacy?' },
];

export interface Place {
  name: string;
  text: string;
  /** What the app says about its halal status. */
  status?: 'Halal-certified' | 'Says it’s halal' | 'Muslim-owned';
}

export interface HalalCity {
  name: string;
  /** Places to eat and pray in the app. */
  count: number;
  date: string;
  /** Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha. Worked out by the app for the city centre. */
  times: string[];
  eat: Place[];
  pray: Place[];
}

export const prayers = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export const halal: HalalCity[] = [
  {
    name: 'Saigon',
    count: 23,
    date: 'Tue 22 Dec',
    times: ['04:42', '06:07', '11:52', '15:10', '17:37', '18:52'],
    eat: [
      { name: 'Halal@Saigon', text: 'Malaysian and Vietnamese', status: 'Muslim-owned' },
      { name: 'Phở Muslim', text: 'Vietnamese beef phở, bò kho', status: 'Muslim-owned' },
      { name: 'Haji Osman', text: 'Opposite Bến Thành market', status: 'Muslim-owned' },
    ],
    pray: [
      { name: 'Masjid Musulman', text: 'District 1 · space for women' },
      { name: 'Masjid Al-Rahim', text: 'Near Bến Thành market · space for women' },
    ],
  },
  {
    name: 'Hanoi',
    count: 11,
    date: 'Wed 16 Dec',
    times: ['04:58', '06:26', '11:52', '14:57', '17:18', '18:37'],
    eat: [
      { name: 'Nan n Kabab', text: 'Pakistani and Afghan grill', status: 'Halal-certified' },
      { name: 'Phở Muslim', text: 'By Đồng Xuân market', status: 'Halal-certified' },
      { name: 'Abdul Karim', text: 'Malaysian and Vietnamese', status: 'Says it’s halal' },
    ],
    pray: [
      { name: 'Masjid Al-Noor', text: 'Old Quarter · space for women' },
      { name: 'Nội Bài Airport', text: 'Prayer room, Terminal T2' },
    ],
  },
  {
    name: 'Hoi An',
    count: 4,
    date: 'Sat 19 Dec',
    times: ['04:42', '06:08', '11:44', '14:56', '17:19', '18:36'],
    eat: [
      { name: 'Tasty House', text: 'Vietnamese and Indian', status: 'Halal-certified' },
      { name: 'Phở Hub Signature', text: 'An Bàng beach', status: 'Halal-certified' },
      { name: 'Baba’s Kitchen', text: 'North and South Indian', status: 'Says it’s halal' },
    ],
    pray: [{ name: 'Tasty House', text: 'No mosque listed. This one has a prayer room upstairs.' }],
  },
];
