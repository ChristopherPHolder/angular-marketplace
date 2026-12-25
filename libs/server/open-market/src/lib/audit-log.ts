import { DateTime, Effect } from 'effect';
import { Records } from '@marketplace/toolkit/storage';
import { History, HistoryEntry } from './history';
import { Visitor } from '@marketplace/server/session';

/** One line of what the people who run a market did. */
export interface AuditLine {
  readonly id: string;
  readonly who: string;
  readonly did: string;
  readonly toWhat: string;
  readonly when: string;
}

export interface AccountLook {
  readonly id: string;
  readonly who: string;
  readonly whoseAccount: string;
  readonly when: string;
  readonly why: string;
}

/** Enough to look something up, and not forever. */
const MOST = 1000;

/**
 * What staff did on one market. They add to it by doing something, and in no
 * other way. What they do as buyers or sellers is their own business.
 */
export interface AuditLog {
  /** The latest first. */
  readonly lines: Effect.Effect<readonly AuditLine[]>;
  /** Every look into somebody's account, the latest first. */
  readonly looks: Effect.Effect<readonly AccountLook[]>;
  /** For what isn't about one thing, such as a published version. */
  readonly add: (
    visitor: Visitor,
    did: string,
    toWhat: string,
  ) => Effect.Effect<void>;
  readonly addLook: (
    visitor: Visitor,
    whoseAccount: string,
    why: string,
  ) => Effect.Effect<void>;
}

export const makeAuditLog = (
  history: History,
  saved?: {
    readonly lines: Records<AuditLine>;
    readonly looks: Records<AccountLook>;
  },
): Effect.Effect<AuditLog> =>
  Effect.sync(() => {
    let kept = latestFirst(saved?.lines);
    let looked = latestFirst(saved?.looks);
    let count = [...kept, ...looked].reduce(
      (most, { id }) => Math.max(most, Number(id.replace('line-', '')) || 0),
      0,
    );

    const start = ({ user }: Visitor) =>
      Effect.map(DateTime.now, (now) => ({
        id: `line-${++count}`,
        who: user?.name ?? '',
        when: DateTime.formatIso(now),
      }));

    return {
      looks: Effect.sync(() => looked),
      lines: Effect.map(history.entries, (entries) =>
        [
          ...kept,
          ...entries
            .filter(({ side, kind }) => side === 'staff' && kind !== 'noted')
            .map(lineOf),
        ]
          .toSorted((a, b) => b.when.localeCompare(a.when))
          .slice(0, MOST),
      ),
      add: (visitor, did, toWhat) =>
        Effect.map(start(visitor), (started) => {
          const line = { ...started, did, toWhat };
          saved?.lines.set(line.id, line);
          kept = [line, ...kept].slice(0, MOST);
        }),
      addLook: (visitor, whoseAccount, why) =>
        Effect.map(start(visitor), (started) => {
          const look = { ...started, whoseAccount, why };
          saved?.looks.set(look.id, look);
          looked = [look, ...looked].slice(0, MOST);
        }),
    };
  });

const latestFirst = <T>(saved?: Records<T>): readonly T[] =>
  (saved?.entries() ?? []).map(([, one]) => one).reverse();

const lineOf = (entry: HistoryEntry): AuditLine => ({
  id: entry.id,
  who: entry.personName ?? '',
  did: describe(entry),
  toWhat: entry.about.name,
  when: entry.at,
});

function describe({ kind, about, changes = [] }: HistoryEntry): string {
  const what = withArticle(about.kind.replaceAll('-', ' '));
  const status = changes.find(({ field }) => field === 'status');
  switch (kind) {
    case 'created':
      return `Added ${what}`;
    case 'removed':
      return `Removed ${what}`;
    case 'said':
      return `Wrote about ${what}`;
    default:
      return status
        ? `Changed ${what} to “${String(status.to).replaceAll('-', ' ')}”`
        : `Changed ${what}: ${changes.map(({ field }) => inWords(field)).join(', ')}`;
  }
}

const withArticle = (noun: string) =>
  `${/^[aeio]/.test(noun) ? 'an' : 'a'} ${noun}`;

/** `handledByName` → `handled by` */
const inWords = (field: string) =>
  field
    .replace(/(Id|Name)$/, '')
    .replace(/([A-Z])/g, ' $1')
    .toLowerCase();
