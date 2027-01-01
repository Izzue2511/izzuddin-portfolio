/**
 * Why SoloSimple exists, as the questions of somebody about to travel alone for the first time. Each is answered by a
 * screen on the phone. Only what its six features in the list don't already show is asked here. Every word and number
 * comes from the app or its content pack.
 */

export interface Row {
  name: string;
  text?: string;
  /** On the right: a day. */
  value?: string;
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
  /** What to say, at the foot of the screen. */
  say?: string;
  offline?: boolean;
}

export interface Question {
  ask: string;
  answer: string;
  card: Card;
}

export const questions: Question[] = [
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
        { name: 'Explore at your own pace', text: 'Monday 21 December', value: 'Day 8' },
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
      rows: [
        { name: 'Say no and keep walking.', text: 'No reason needed.' },
        { name: 'Open your ride app.', text: 'Match the plate and the driver photo.' },
        { name: 'Stay where staff can see you.', text: 'Unsure? Ask a uniformed airport worker.' },
      ],
      say: 'Không, cảm ơn.',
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
        { name: 'Cho em xuống ở đây.', text: 'Let me off here, please.' },
        { name: 'Em bị lạc đường.', text: 'I’m lost.' },
      ],
    },
  },
];
