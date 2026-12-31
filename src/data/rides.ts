/**
 * Rides SoloSimple can plan in Ho Chi Minh City: its metro line and two of its bus routes, from the first stop.
 * The stops, fares, times and rules are the app's own. This is apart from the rest of the trip because it's sent to the browser.
 */

export interface Stop {
  name: string;
  /** What it is, in English. */
  en?: string;
  /** Along the metro line from the first station. */
  km?: number;
  /** On the bus from the first stop. */
  minutes?: number;
  /** In dong from the first station, with cash. */
  cash?: number;
}

export interface Line {
  id: 'metro' | '109' | '152';
  name: string;
  /** On the square with the line's colour. */
  sign: string;
  color: string;
  /** Minutes to wait on average. */
  wait: number;
  /** How often a bus comes. */
  every?: string;
  /** In dong, where every ride costs the same. */
  fare?: number;
  note: string;
  stops: Stop[];
  /** The stop that's chosen first. */
  first: number;
}

export const lines: Line[] = [
  {
    id: 'metro',
    name: 'Metro',
    sign: 'L1',
    color: '#d7282f',
    wait: 6,
    note: 'Times are estimates from the timetable, not live.',
    first: 10,
    stops: [
      { name: 'Bến Thành', km: 0, cash: 0 },
      { name: 'Nhà hát Thành phố', en: 'Opera House', km: 0.715, cash: 7000 },
      { name: 'Ba Son', km: 1.706, cash: 7000 },
      { name: 'Công viên Văn Thánh', en: 'Van Thanh Park', km: 3.52, cash: 7000 },
      { name: 'Tân Cảng', km: 4.438, cash: 7000 },
      { name: 'Thảo Điền', km: 5.596, cash: 7000 },
      { name: 'An Phú', km: 6.553, cash: 7000 },
      { name: 'Rạch Chiếc', km: 8.207, cash: 9000 },
      { name: 'Phước Long', km: 9.673, cash: 10_000 },
      { name: 'Bình Thái', km: 11.066, cash: 12_000 },
      { name: 'Thủ Đức', km: 12.81, cash: 14_000 },
      { name: 'Khu Công nghệ cao', en: 'High-Tech Park', km: 15.19, cash: 16_000 },
      { name: 'Đại học Quốc gia', en: 'National University', km: 16.765, cash: 18_000 },
      { name: 'Bến xe Suối Tiên', en: 'Suoi Tien Terminal', km: 18.821, cash: 20_000 },
    ],
  },
  {
    id: '109',
    name: 'Bus 109',
    sign: '109',
    color: '#0c8265',
    wait: 10,
    every: 'Every 15–25 min',
    fare: 15_000,
    note: 'Leaves from Terminal 3 (domestic) only. Traffic can make buses late.',
    first: 8,
    stops: [
      { name: 'Nhà ga T3 Sân bay Tân Sơn Nhất', en: 'Airport Terminal 3', minutes: 0 },
      { name: 'Maximark Cộng Hòa', minutes: 13 },
      { name: 'Bảo tàng Miền Đông', en: 'Eastern Military Museum', minutes: 17 },
      { name: 'Ngã tư Trần Huy Liệu', en: 'Trần Huy Liệu junction', minutes: 23 },
      { name: 'Chùa Vĩnh Nghiêm', en: 'Vĩnh Nghiêm Pagoda', minutes: 26 },
      { name: 'Viện Pasteur', minutes: 29 },
      { name: 'Trường THPT Lê Quý Đôn', minutes: 33 },
      { name: 'Tòa án Nhân dân Thành phố', en: 'City People’s Court', minutes: 36 },
      { name: 'Trạm trung chuyển Hàm Nghi', en: 'Hàm Nghi interchange', minutes: 39 },
      { name: 'Khách sạn New World', minutes: 41 },
      { name: 'Bến xe buýt Sài Gòn', en: 'Saigon bus terminal', minutes: 45 },
    ],
  },
  {
    id: '152',
    name: 'Bus 152',
    sign: '152',
    color: '#2563eb',
    wait: 8,
    every: 'Every 12–20 min',
    fare: 5000,
    note: 'From Terminal 2, where international flights land. Traffic can make buses late.',
    first: 7,
    stops: [
      { name: 'Sân bay Quốc tế Tân Sơn Nhất', en: 'Airport Terminal 2', minutes: 0 },
      { name: 'Ga Quốc nội Sân bay Tân Sơn Nhất', en: 'Airport Terminal 1', minutes: 1 },
      { name: 'Vòng xoay Lăng Cha Cả', en: 'Lăng Cha Cả roundabout', minutes: 8 },
      { name: 'Bảo tàng Miền Đông', en: 'Eastern Military Museum', minutes: 10 },
      { name: 'Chùa Vĩnh Nghiêm', en: 'Vĩnh Nghiêm Pagoda', minutes: 18 },
      { name: 'Trường THPT Lê Quý Đôn', minutes: 25 },
      { name: 'Tòa án Nhân dân Thành phố', en: 'City People’s Court', minutes: 27 },
      { name: 'Trạm trung chuyển Hàm Nghi', en: 'Hàm Nghi interchange', minutes: 30 },
      { name: 'Nguyễn Thị Nghĩa', minutes: 33 },
      { name: 'Chợ Nancy', minutes: 41 },
      { name: 'Khu dân cư Trung Sơn', minutes: 52 },
    ],
  },
];

const dong = new Intl.NumberFormat('en-US');
const clock = (minutes: number) => `${String(9 + Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** A ride from the first stop, leaving at 09:00. The waiting, minutes and fares follow the app's own rules. */
export const ride = (line: Line, stop: number) => {
  const metro = line.id === 'metro';
  const [from, to] = [line.stops[0], line.stops[stop]];
  const last = line.stops.at(-1)!;
  // Five minutes to the platform or the stop, then half the usual gap. The metro takes three minutes for each station.
  const board = 5 + line.wait;
  const arrive = board + (metro ? stop * 3 : to.minutes!);
  return {
    from: from.name,
    to: to.name,
    en: to.en ?? '',
    sum: metro ? `${to.km!.toFixed(1)} km · ${stop} ${stop === 1 ? 'stop' : 'stops'} · about ${arrive} min` : `${line.every} · about ${arrive} min`,
    cost: metro ? 'Cash' : 'Normal fare',
    fare: `${dong.format(metro ? to.cash! : line.fare!)} VND`,
    // The card reader and the app take a thousand off.
    card: metro ? `${dong.format(to.cash! - 1000)} VND` : '',
    go: metro ? `Go into ${from.name} station` : 'Go to the airport stop',
    board: metro ? `Board towards ${last.name}` : `Board bus ${line.sign} towards ${last.name}`,
    off: `Get off at ${to.name}`,
    boardAt: clock(board),
    offAt: clock(arrive),
    vi: metro ? `Cho tôi một vé đến ga ${to.name}.` : to.name,
    say: metro ? `One ticket to ${to.name} station, please.` : 'Tell the conductor your stop, or press the bell, before you reach it.',
    note: line.note,
  };
};
