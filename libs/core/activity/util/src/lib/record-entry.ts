import { LogEntry } from './log-entry';
import { Note } from './note';

/** One thing in the history of a record, as the backend tells it. */
export interface RecordEntry {
  readonly id: string;
  readonly at: string;
  /** `said` is read by both sides, `noted` only by the side that wrote it. */
  readonly kind: 'created' | 'changed' | 'removed' | 'said' | 'noted';
  /** Nothing when it happened by itself. */
  readonly side?: 'staff' | 'seller' | 'maker';
  /** Missing for people whose name isn't everybody's business. */
  readonly personName?: string;
  readonly changes?: readonly FieldChange[];
  readonly text?: string;
  readonly isMine: boolean;
}

export interface FieldChange {
  /** Its name in the entity, such as `price`. */
  readonly field: string;
  readonly from?: unknown;
  readonly to?: unknown;
}

/** How a page calls the fields of its record. Both answers are ready to read. */
export interface RecordWords {
  /** Nothing for a field that isn't worth telling. */
  labelOf(field: string): string | undefined;
  say(field: string, value: unknown): string;
}

/**
 * The fields of a record in English: `{ price: 'Price', status: { label: 'Status', options: LISTING_STATUSES } }`.
 */
export type RecordFields = Readonly<
  Record<
    string,
    | string
    | {
        readonly label: string;
        readonly options: readonly {
          readonly value: string;
          readonly label: string;
        }[];
      }
  >
>;

const LABELS = {
  created: 'Created',
  removed: 'Removed',
  said: 'Wrote something',
};

/** For `core-activity-log`. A change of several fields is one entry for each. */
export function logOf(
  history: readonly RecordEntry[],
  words: RecordWords,
): readonly LogEntry[] {
  return history.flatMap((entry): readonly LogEntry[] => {
    const { id, at, kind, text, changes = [] } = entry;
    const personName = entry.personName ?? (entry.side && 'The team');
    if (kind === 'noted') return [];
    if (kind !== 'changed') {
      return [{ id, at, personName, text, label: LABELS[kind] }];
    }
    return changes.flatMap(({ field, from, to }) => {
      const label = words.labelOf(field);
      const say = (value: unknown) =>
        value === undefined || value === null || value === ''
          ? undefined
          : words.say(field, value);
      return label
        ? [
            {
              id: `${id}:${field}`,
              at,
              personName,
              label,
              from: say(from),
              to: say(to),
            },
          ]
        : [];
    });
  });
}

/** For `core-notes`: what this side keeps to itself. */
export function notesOf(history: readonly RecordEntry[]): readonly Note[] {
  return history
    .filter(({ kind }) => kind === 'noted')
    .map(({ id, at, personName = 'The team', text = '', isMine }) => ({
      id,
      at,
      personName,
      text,
      isMine,
    }));
}
