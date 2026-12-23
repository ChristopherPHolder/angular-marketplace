export interface HandoverPoint {
  readonly id: string;
  readonly label: string;
  readonly hint?: string;
}

export interface HandoverPointGroup {
  readonly name: string;
  readonly points: readonly HandoverPoint[];
}

/** What to look at together, in the order one walks around it. */
export const HANDOVER_POINTS: readonly HandoverPointGroup[] = [
  {
    name: 'The thing itself',
    points: [
      {
        id: 'as-described',
        label: 'It is what the listing said',
        hint: 'Hold the listing next to it, photo by photo.',
      },
      {
        id: 'works',
        label: 'It works as it should',
        hint: 'Switch it on, start it, open and close everything.',
      },
      {
        id: 'number',
        label: 'The number on it is the one in the papers',
        hint: 'A serial number, or the one on the frame.',
      },
    ],
  },
  {
    name: 'Papers',
    points: [
      { id: 'title', label: 'The papers that say who owns it' },
      { id: 'services', label: 'Proof of repairs and services' },
      { id: 'manual', label: 'Instructions' },
    ],
  },
  {
    name: 'What belongs to it',
    points: [
      { id: 'keys', label: 'All keys and remote controls' },
      { id: 'extras', label: 'Everything the listing promised with it' },
    ],
  },
];

/** What a meter can say on the day. */
export const READINGS: readonly string[] = [
  'Mileage',
  'Operating hours',
  'Electricity meter',
  'Gas meter',
  'Water meter',
  'Serial number',
];
