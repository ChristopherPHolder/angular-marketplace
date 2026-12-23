export const WEEK_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export const MOMENT_KINDS = [
  { value: 'alone', label: 'On their own' },
  { value: 'together', label: 'With others' },
  { value: 'free', label: 'Not work' },
] as const;

/** Something somebody does at a time of the week. */
export interface WeekMoment {
  readonly person: string;
  readonly role?: string;
  readonly day: (typeof WEEK_DAYS)[number];
  /** Such as `09:30`. */
  readonly from: string;
  readonly to: string;
  readonly what: string;
  readonly kind?: (typeof MOMENT_KINDS)[number]['value'];
}

/** What a market can choose about this widget. */
export interface AWeekHereOptions {
  readonly heading: string;
  readonly text: string;
  /** Of several people, in any order. */
  readonly moments: readonly WeekMoment[];
}

export const A_WEEK_HERE_DEFAULTS: AWeekHereOptions = {
  heading: 'A week, as it really is',
  text: 'Three people wrote down what they did last week. Nobody corrected it.',
  moments: [
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Monday',
      from: '09:00',
      to: '12:30',
      what: 'Answers messages',
      kind: 'alone',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Monday',
      from: '12:30',
      to: '13:30',
      what: 'Lunch with the team',
      kind: 'free',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Monday',
      from: '13:30',
      to: '17:00',
      what: 'Calls people back',
      kind: 'alone',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Tuesday',
      from: '09:00',
      to: '10:00',
      what: 'Shows the product team what keeps coming back',
      kind: 'together',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Tuesday',
      from: '10:00',
      to: '15:30',
      what: 'Answers messages',
      kind: 'alone',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Wednesday',
      from: '12:00',
      to: '20:00',
      what: 'Evening shift, with music',
      kind: 'alone',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Thursday',
      from: '10:00',
      to: '12:00',
      what: 'An hour of Spanish',
      kind: 'free',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Thursday',
      from: '12:00',
      to: '17:00',
      what: 'Decides on refunds',
      kind: 'together',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Friday',
      from: '09:00',
      to: '13:00',
      what: 'Answers messages',
      kind: 'alone',
    },
    {
      person: 'Noor',
      role: 'Customer care',
      day: 'Friday',
      from: '13:00',
      to: '14:00',
      what: 'The week in one hour, with cake',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Monday',
      from: '06:00',
      to: '06:30',
      what: 'Plans the day with everybody',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Monday',
      from: '06:30',
      to: '11:00',
      what: 'Packs along where it is busy',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Monday',
      from: '11:00',
      to: '14:00',
      what: 'Orders boxes and answers carriers',
      kind: 'alone',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Tuesday',
      from: '06:00',
      to: '14:00',
      what: 'Shows two new people how we pack',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Wednesday',
      from: '06:00',
      to: '10:00',
      what: 'Counts what is on the shelves',
      kind: 'alone',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Wednesday',
      from: '10:00',
      to: '14:00',
      what: 'Moves the shelves closer to the door',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Thursday',
      from: '06:00',
      to: '12:00',
      what: 'Packs along where it is busy',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Thursday',
      from: '12:00',
      to: '14:00',
      what: 'Shifts for the next two weeks',
      kind: 'alone',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Friday',
      from: '06:00',
      to: '11:00',
      what: 'The last lorry before the weekend',
      kind: 'together',
    },
    {
      person: 'Edda',
      role: 'Warehouse lead',
      day: 'Friday',
      from: '11:00',
      to: '12:00',
      what: 'Breakfast, late but long',
      kind: 'free',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Monday',
      from: '10:00',
      to: '10:30',
      what: 'Who does what this week',
      kind: 'together',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Monday',
      from: '10:30',
      to: '17:00',
      what: 'Builds, at home',
      kind: 'alone',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Tuesday',
      from: '09:30',
      to: '12:00',
      what: 'Two at one keyboard',
      kind: 'together',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Tuesday',
      from: '13:00',
      to: '17:30',
      what: 'Builds, with us',
      kind: 'alone',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Wednesday',
      from: '09:30',
      to: '15:00',
      what: 'Nobody may ask anything',
      kind: 'alone',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Wednesday',
      from: '15:00',
      to: '16:00',
      what: 'Football',
      kind: 'free',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Thursday',
      from: '09:30',
      to: '11:00',
      what: 'Listens in on customer care',
      kind: 'together',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Thursday',
      from: '11:00',
      to: '17:30',
      what: 'Repairs what the calls were about',
      kind: 'alone',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Friday',
      from: '09:30',
      to: '12:00',
      what: 'Shows it to everybody',
      kind: 'together',
    },
    {
      person: 'Samir',
      role: 'Backend developer',
      day: 'Friday',
      from: '13:00',
      to: '16:00',
      what: 'Learns something new',
      kind: 'free',
    },
  ],
};

/** Fills the gaps. */
export function readAWeekHereOptions(
  options: Partial<AWeekHereOptions> = {},
): AWeekHereOptions {
  return { ...A_WEEK_HERE_DEFAULTS, ...options };
}
