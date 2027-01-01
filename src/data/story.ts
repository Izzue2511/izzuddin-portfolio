/**
 * Why SoloSimple exists, as the questions of somebody about to travel alone for the first time. Each is answered by a
 * screen on the phone. Every word, fare and number comes from the app, its content pack or its server.
 */
import { halal, prayers } from './trip';

export interface Row {
  name: string;
  text?: string;
  /** On the right: a fare, a time or a day. */
  value?: string;
  /** Has a box to tick, and whether it's ticked. */
  done?: boolean;
}

export interface Card {
  /** The colour of the screen. */
  tone: string;
  /** Needs white words. */
  dark?: boolean;
  /** The title is all there is to see, so it's set much larger. */
  big?: boolean;
  label: string;
  title: string;
  text?: string;
  rows: Row[];
  /** The way to Makkah, in degrees from north. */
  qibla?: number;
  offline?: boolean;
}

export interface Question {
  ask: string;
  answer: string;
  card: Card;
}

const hanoi = halal.find((city) => city.name === 'Hanoi')!;

export const questions: Question[] = [
  {
    ask: 'Am I ready?',
    answer: '32 things to sort out at home, from the eSIM to the travel clinic.',
    card: {
      tone: '#d9f28b',
      label: 'Before you go',
      title: '3 of 32 done',
      rows: [
        { name: 'Buy your eSIM', text: 'Activate it only after landing', done: true },
        { name: 'Share your plan with family', text: 'Dates, cities, hotel', done: true },
        { name: 'Travel clinic, 4–8 weeks before', text: 'Routine vaccines up to date', done: true },
        { name: 'Your medicines, plus a few days extra', done: false },
        { name: 'Vietnam pre-arrival form', text: 'Free on .gov.vn', done: false },
      ],
    },
  },
  {
    ask: 'What’s next?',
    answer: 'Two dates and a few cities make a plan, or bring your own. Home follows it, one step at a time.',
    card: {
      tone: '#4fae8b',
      label: 'Day 2 in Hanoi',
      title: 'Walk the Old Quarter early',
      text: 'Before the heat and the scooters',
      rows: [
        { name: 'Lakes, temples and coffee', value: 'Day 3' },
        { name: 'Leave today open', value: 'Day 4' },
        { name: 'On to Hoi An', value: 'Day 5' },
      ],
    },
  },
  {
    ask: 'What if there’s no signal?',
    answer: 'The itinerary is stored on the phone, with the guides and the phrases.',
    card: {
      tone: '#2c6b57',
      dark: true,
      offline: true,
      label: 'My itinerary',
      title: 'Still here, offline',
      rows: [
        { name: 'On to Hoi An', text: 'Friday 18 December', value: 'Day 5' },
        { name: 'Old town at lantern time', text: 'Saturday 19 December', value: 'Day 6' },
        { name: 'Bike to An Bang beach', text: 'Sunday 20 December', value: 'Day 7' },
      ],
    },
  },
  {
    ask: 'Is this a scam?',
    answer: '11 tricks travelers meet in Vietnam, with what to do and what to say.',
    card: {
      tone: '#ee8e74',
      label: 'Airport arrivals',
      title: 'Someone says “Grab”',
      text: 'Real Grab drivers never walk up to you. Your driver waits in the car, at the pin.',
      rows: [{ name: 'Say no and keep walking.' }, { name: 'Open your ride app.' }, { name: 'Stay where staff can see you.' }],
    },
  },
  {
    ask: 'How do I get there cheaply?',
    answer: 'By metro, by bus or with a driver. It compares 7 rides, then opens Grab, Green SM or be to book.',
    card: {
      tone: '#62b5dc',
      label: 'Ho Chi Minh City',
      title: 'Ways to get around',
      rows: [
        { name: 'Bus 109', text: 'About 45 min from the airport', value: 'Free' },
        { name: 'Metro Line 1', text: 'Cash, by distance', value: '7,000–20,000₫' },
        { name: 'Green SM Bike', text: '5 km, likely cheapest', value: '27,000₫' },
        { name: 'GrabBike', text: '5 km', value: '33,000₫' },
        { name: 'GrabCar', text: '5 km', value: '74,000₫' },
      ],
    },
  },
  {
    ask: 'Where can I eat and pray?',
    answer: '77 halal places, mosques and prayer rooms in 10 cities. Prayer times and the qibla work offline.',
    card: {
      tone: '#aaa6f2',
      label: `Hanoi, ${hanoi.date}`,
      title: 'Qibla 284°',
      qibla: 284,
      rows: prayers.map((name, i) => ({ name, value: hanoi.times[i] })).filter(({ name }) => name !== 'Sunrise'),
    },
  },
  {
    ask: 'How do I say it?',
    answer: '80 phrases to play aloud or show: for food, fares, help and saying no.',
    card: {
      tone: '#e6b04c',
      label: 'No, thank you.',
      title: 'Không, cảm ơn.',
      big: true,
      rows: [
        { name: 'Bao nhiêu tiền?', text: 'How much?' },
        { name: 'Ở đây có món halal không?', text: 'Do you have halal food?' },
        { name: 'Gần đây có nhà thờ Hồi giáo không?', text: 'Is there a mosque near here?' },
      ],
    },
  },
  {
    ask: 'Would anyone notice?',
    answer: 'Set a time to be back. Miss it, and someone you trust gets a message, even if your phone is off.',
    card: {
      tone: '#193f33',
      dark: true,
      label: 'Your trusted contact’s phone',
      title: '00:10',
      big: true,
      // The words are what SoloSimple's server sends.
      rows: [
        {
          name: 'SoloSimple, on Telegram',
          text: 'Aisyah planned to confirm they were safe by 00:00 on 20 Dec (UTC+7) and hasn’t yet. Please try to reach them.',
        },
      ],
    },
  },
];
