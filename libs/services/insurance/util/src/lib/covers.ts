/** Kinds of things we cover, with what a year costs in percent of their worth. */
export const INSURED_KINDS = [
  { value: 'vehicle', label: 'A vehicle', rate: 3 },
  { value: 'home', label: 'A home', rate: 0.12 },
  { value: 'device', label: 'A device', rate: 9 },
  { value: 'valuable', label: 'Something precious', rate: 1.5 },
] as const;

export type InsuredKind = (typeof INSURED_KINDS)[number]['value'];

/** What can happen, from the most to the least common. */
export const RISKS = [
  'Theft',
  'Fire and water',
  'Storm and hail',
  'Damage somebody else did',
  'Accidents that were your own fault',
  'A replacement while it is repaired',
] as const;

export type Risk = (typeof RISKS)[number];

/** One of the ways to cover something. */
export interface Cover {
  readonly name: string;
  /** Who it is for, in one sentence. */
  readonly text: string;
  readonly includes: readonly Risk[];
  /** What it costs, compared with the one in the middle. */
  readonly share: number;
}

/** From little to everything. Made up, like everything that costs something in this demo. */
export const COVERS: readonly Cover[] = [
  {
    name: 'Basics',
    text: 'For what you could replace yourself',
    includes: RISKS.slice(0, 3),
    share: 0.5,
  },
  {
    name: 'Comfort',
    text: 'For what you use every day',
    includes: RISKS.slice(0, 5),
    share: 1,
  },
  {
    name: 'All-round',
    text: 'For what you can’t do without',
    includes: RISKS,
    share: 1.35,
  },
];

/** What somebody pays themselves each time, and how much cheaper it gets, in percent. */
export const EXCESSES = [
  { amount: 0, discount: 0 },
  { amount: 150, discount: 10 },
  { amount: 500, discount: 20 },
  { amount: 1000, discount: 30 },
] as const;
