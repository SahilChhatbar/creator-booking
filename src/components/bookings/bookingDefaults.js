export const TIMEZONES = [
  'Asia/Kolkata (IST)',
  'America/New_York (EST)',
  'America/Los_Angeles (PST)',
  'Europe/London (GMT)',
  'Asia/Singapore (SGT)',
];

export const BREAK_OPTIONS = ['None', '5 min', '10 min', '15 min', '30 min'];
export const NOTICE_OPTIONS = ['2 hours', '6 hours', '12 hours', '24 hours', '48 hours'];
export const WINDOW_OPTIONS = [
  '7 days ahead',
  '14 days ahead',
  '30 days ahead',
  '60 days ahead',
  '90 days ahead',
];

export const RECOMMENDED_RULES = {
  breakMinutes: '15 min',
  minNotice: '24 hours',
  bookingWindow: '30 days ahead',
};

export const INITIAL_WEEKLY_HOURS = [
  {
    id: 'mon',
    day: 'Monday',
    enabled: true,
    slots: [
      { id: 'mon-1', start: '10:00 AM', end: '1:00 PM' },
      { id: 'mon-2', start: '3:00 PM', end: '6:00 PM' },
    ],
  },
  {
    id: 'tue',
    day: 'Tuesday',
    enabled: true,
    slots: [
      { id: 'tue-1', start: '10:00 AM', end: '1:00 PM' },
      { id: 'tue-2', start: '2:00 PM', end: '6:00 PM' },
    ],
  },
  {
    id: 'wed',
    day: 'Wednesday',
    enabled: true,
    slots: [{ id: 'wed-1', start: '10:00 AM', end: '6:00 PM' }],
  },
  {
    id: 'thu',
    day: 'Thursday',
    enabled: true,
    slots: [
      { id: 'thu-1', start: '11:00 AM', end: '1:00 PM' },
      { id: 'thu-2', start: '2:00 PM', end: '6:00 PM' },
    ],
  },
  {
    id: 'fri',
    day: 'Friday',
    enabled: true,
    slots: [{ id: 'fri-1', start: '10:00 AM', end: '4:00 PM' }],
  },
  {
    id: 'sat',
    day: 'Saturday',
    enabled: true,
    slots: [{ id: 'sat-1', start: '11:00 AM', end: '2:00 PM' }],
  },
  {
    id: 'sun',
    day: 'Sunday',
    enabled: false,
    slots: [{ id: 'sun-1', start: '10:00 AM', end: '2:00 PM' }],
  },
];

export const INITIAL_UNAVAILABLE = [
  {
    id: 'unavail-1',
    month: 'OCT',
    year: 2026,
    dates: '15–18',
    title: 'Travelling',
    subtitle: 'Unavailable all day',
  },
];

export const DEFAULT_CALL_PRICING = {
  videoEnabled: true,
  videoDuration: '30 min',
  videoPrice: '1500',
  voiceEnabled: true,
  voiceDuration: '15 min',
  voicePrice: '800',
};

export const DEFAULT_AVAILABILITY_DATA = {
  timezone: TIMEZONES[0],
  weeklyHours: INITIAL_WEEKLY_HOURS,
  unavailableDays: INITIAL_UNAVAILABLE,
  bookingRules: RECOMMENDED_RULES,
  callPricing: DEFAULT_CALL_PRICING,
};

export const INITIAL_BOOKING_REQUESTS = [
  {
    id: 'req-priya',
    initial: 'P',
    name: 'Priya Sharma',
    possessivePronoun: 'her',
    callType: 'Video',
    duration: '30 min',
    subtitle: '@priya.wellness · First-time booking',
    panelSubtitle: '@priya.wellness · Fan since Aug 2026',
    historyBadge: 'First-time booking',
    price: '₹1,500',
    respondIn: 'Respond in 22h',
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    slotConflict: '1 other request for this time · the first one you accept gets the slot',
    dayLabel: 'THU',
    dayNum: '8',
    timeRange: '4:00 – 4:30 PM',
    note: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: 'req-rohan',
    initial: 'R',
    name: 'Rohan Mehta',
    possessivePronoun: 'his',
    callType: 'Voice',
    duration: '15 min',
    subtitle: '@rohan.lifts · Booked 2 calls before',
    panelSubtitle: '@rohan.lifts · Fan since May 2026',
    historyBadge: 'Booked 2 calls before',
    price: '₹800',
    respondIn: 'Respond in 40h',
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    dayLabel: 'FRI',
    dayNum: '9',
    timeRange: '11:00 – 11:15 AM',
    note: 'Quick fitness Q&A, following up on your last reel.',
  },
];

export const INITIAL_UPCOMING_CALLS = [
  {
    id: 'up-kabir',
    dayLabel: 'TODAY',
    dayNum: '5',
    isToday: true,
    initial: 'K',
    name: 'Kabir Singh',
    timeRange: '4:00 – 4:30 PM',
    callType: 'Video',
    duration: '30 min',
    price: '₹1,500',
    startsIn: 'Starts in 8 min',
    joinOpen: true,
    note: 'Looking forward to feedback on my creator portfolio and brand pitch deck.',
  },
  {
    id: 'up-ananya',
    dayLabel: 'WED',
    dayNum: '7',
    isToday: false,
    initial: 'A',
    name: 'Ananya Rao',
    timeRange: '6:00 – 6:15 PM',
    callType: 'Voice',
    duration: '15 min',
    price: '₹800',
    joinOpen: false,
    note: 'Want to discuss content cadence and camera gear recommendations.',
  },
  {
    id: 'up-meera',
    dayLabel: 'SAT',
    dayNum: '10',
    isToday: false,
    initial: 'M',
    name: 'Meera Iyer',
    timeRange: '12:00 – 12:30 PM',
    callType: 'Video',
    duration: '30 min',
    price: '₹1,500',
    joinOpen: false,
    note: 'Collaborating on a skincare shoot next month.',
  },
];
