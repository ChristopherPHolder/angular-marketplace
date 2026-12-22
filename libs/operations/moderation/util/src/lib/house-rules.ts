import {
  FormSchema,
  RowColumn,
  cellsOf,
  rowOf,
  toOptions,
} from '@marketplace/core/forms/util';

/** What a market watches out for in listings. Every market has its own. */
export interface HouseRules {
  /** Words that mean trouble, and why. */
  readonly words: readonly WatchedWord[];
  /** Phone numbers, e-mail addresses and links lead people away. */
  readonly noContact: boolean;
  readonly fewestPictures: number;
  /** In characters. */
  readonly shortestDescription: number;
  /** How many times cheaper than others is suspicious. 0 never is. */
  readonly tooCheap: number;
  /** How much of a picture or text has to be the same to look copied, in percent. */
  readonly copiedFrom: number;
}

export interface WatchedWord {
  readonly word: string;
  readonly isForbidden: boolean;
  readonly note?: string;
}

export const HOUSE_RULES_DEFAULTS: HouseRules = {
  words: [
    { word: 'replica', isForbidden: true, note: 'Copies of a brand' },
    { word: 'wire transfer', isForbidden: true, note: 'Paid outside of here' },
    { word: 'prescription', isForbidden: true, note: 'Medicine' },
    { word: 'guaranteed profit', isForbidden: false, note: 'Too good a deal' },
    { word: 'inspired by', isForbidden: false, note: 'Often a copy' },
  ],
  noContact: true,
  fewestPictures: 1,
  shortestDescription: 40,
  tooCheap: 4,
  copiedFrom: 85,
};

const FORBIDDEN = 'Never allowed';
const LOOK = 'Have a look';

const WORD_COLUMNS: readonly RowColumn[] = [
  { name: 'word', label: 'Word', type: 'text', required: true },
  {
    name: 'does',
    label: 'What to do',
    type: 'text',
    options: toOptions([FORBIDDEN, LOOK]),
  },
  { name: 'note', label: 'Why', type: 'text' },
];

/** The same rules as a form asks for them. */
export const HOUSE_RULES_FORM: FormSchema = {
  fields: [
    {
      name: 'words',
      label: 'Words to watch out for',
      type: 'rows',
      most: 200,
      help: 'Also found when somebody writes them with numbers or spaces in between.',
      columns: WORD_COLUMNS,
    },
    {
      name: 'noContact',
      label: 'Point out phone numbers, e-mail addresses and links',
      type: 'yes-no',
    },
    {
      name: 'fewestPictures',
      label: 'Fewest pictures',
      type: 'number',
      required: true,
      min: 0,
      max: 20,
    },
    {
      name: 'shortestDescription',
      label: 'Shortest description',
      type: 'number',
      unit: 'characters',
      required: true,
      min: 0,
      max: 2000,
    },
    {
      name: 'tooCheap',
      label: 'So many times cheaper than others is suspicious',
      type: 'number',
      help: '0 if prices don’t matter.',
      required: true,
      min: 0,
      max: 100,
    },
    {
      name: 'copiedFrom',
      label: 'How alike two things have to be to look copied',
      type: 'number',
      unit: '%',
      required: true,
      min: 50,
      max: 100,
    },
  ],
};

/** What was saved, with defaults for what is missing. */
export function readHouseRules(
  saved: Readonly<Record<string, unknown>> = {},
): HouseRules {
  const { words } = saved;
  const numbers = Object.fromEntries(
    (
      [
        'fewestPictures',
        'shortestDescription',
        'tooCheap',
        'copiedFrom',
      ] as const
    ).map((name) => {
      const value = saved[name];
      const isFine = typeof value === 'number' && value >= 0;
      return [name, isFine ? value : HOUSE_RULES_DEFAULTS[name]];
    }),
  );
  return {
    ...HOUSE_RULES_DEFAULTS,
    ...numbers,
    words: Array.isArray(words)
      ? words.flatMap((row) => readWord(String(row)))
      : HOUSE_RULES_DEFAULTS.words,
    noContact: saved['noContact'] !== false,
  };
}

export function toHouseRulesForm({
  words,
  ...others
}: HouseRules): Readonly<Record<string, unknown>> {
  return {
    ...others,
    words: words.map(({ word, isForbidden, note = '' }) =>
      rowOf([word, isForbidden ? FORBIDDEN : LOOK, note]),
    ),
  };
}

function readWord(row: string): readonly WatchedWord[] {
  const [word, does, note] = cellsOf(row, WORD_COLUMNS);
  if (!word) return [];
  return [{ word, isForbidden: does === FORBIDDEN, ...(note && { note }) }];
}
