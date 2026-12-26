import { randomUUID } from 'node:crypto';
import { DateTime, Effect } from 'effect';
import { Records } from '@marketplace/toolkit/storage';
import { Item } from '@marketplace/server/http';
import { Visitor } from '@marketplace/server/session';

/**
 * Who somebody is to what they changed. `maker` is whoever it belongs to: the
 * buyer of an order, or who reported something.
 */
export type HistorySide = 'staff' | 'seller' | 'maker';

export interface FieldChange {
  readonly field: string;
  readonly from?: unknown;
  readonly to?: unknown;
}

export interface HistoryEntry {
  readonly id: string;
  readonly at: string;
  readonly kind: 'created' | 'changed' | 'removed' | 'said' | 'noted';
  /** What it is about, with its name at the time. */
  readonly about: { readonly kind: string; readonly id: string } & {
    readonly name: string;
  };
  /** Nobody, for what happens by itself. */
  readonly personId?: string;
  readonly personName?: string;
  readonly side?: HistorySide;
  /** The company of whoever acted for a seller. */
  readonly sellerId?: string;
  readonly changes?: readonly FieldChange[];
  readonly text?: string;
}

/** Something that happened to a thing, with who did it. */
interface Happened {
  readonly kind: string;
  readonly item: Item;
  readonly visitor?: Visitor;
  readonly side?: HistorySide;
}

/** Where the name of something is. */
const NAMES = [
  'title',
  'name',
  'subject',
  'subjectText',
  'number',
  'reference',
];
/** They change with everything else and say nothing, or are a history themselves. */
const LEFT_OUT = [
  ...['updatedAt', 'lastSeenAt', 'messages'],
  ...['runs', 'successRate', 'lastRunAt'],
];
/** Each of them says itself what happened when, step by step. */
const OWN_HISTORY = ['workflow-run'];
/** Enough for a long demo, and nobody can fill it up. */
const MOST = 5000;

/** What happened to the things of one market. */
export interface History {
  /** The latest first. */
  readonly entries: Effect.Effect<readonly HistoryEntry[]>;
  readonly of: (
    kind: string,
    id: string,
  ) => Effect.Effect<readonly HistoryEntry[]>;
  readonly created: (happened: Happened) => Effect.Effect<void>;
  readonly removed: (happened: Happened) => Effect.Effect<void>;
  readonly changed: (happened: Happened, before: Item) => Effect.Effect<void>;
  readonly wrote: (
    kind: 'said' | 'noted',
    happened: Happened,
    text: string,
  ) => Effect.Effect<HistoryEntry>;
  readonly forget: (id: string) => Effect.Effect<void>;
}

export const makeHistory = (
  saved?: Records<HistoryEntry>,
): Effect.Effect<History> =>
  Effect.sync(() => {
    let kept: readonly HistoryEntry[] = (saved?.entries() ?? [])
      .map(([, entry]) => entry)
      .reverse();

    const keep = (
      kind: HistoryEntry['kind'],
      { kind: entity, item, visitor, side }: Happened,
      more: Pick<HistoryEntry, 'changes' | 'text'> = {},
    ) =>
      Effect.map(DateTime.now, (now): HistoryEntry => {
        const entry: HistoryEntry = {
          id: randomUUID(),
          at: DateTime.formatIso(now),
          kind,
          about: { kind: entity, id: item.id, name: nameOf(item) },
          personId: visitor?.user?.id,
          personName: visitor?.user?.name,
          side,
          ...(side === 'seller' ? { sellerId: visitor?.sellerId } : {}),
          ...more,
        };
        saved?.set(entry.id, entry);
        const all = [entry, ...kept];
        for (const old of all.slice(MOST)) saved?.delete(old.id);
        kept = all.slice(0, MOST);
        return entry;
      });

    return {
      entries: Effect.sync(() => kept),
      of: (kind, id) =>
        Effect.sync(() =>
          kept.filter(({ about }) => about.kind === kind && about.id === id),
        ),
      created: (happened) =>
        OWN_HISTORY.includes(happened.kind)
          ? Effect.void
          : Effect.asVoid(keep('created', happened)),
      removed: (happened) => Effect.asVoid(keep('removed', happened)),
      changed: (happened, before) => {
        if (OWN_HISTORY.includes(happened.kind)) return Effect.void;
        const changes = changesBetween(before, happened.item);
        return changes.length
          ? Effect.asVoid(keep('changed', happened, { changes }))
          : Effect.void;
      },
      wrote: (kind, happened, text) => keep(kind, happened, { text }),
      forget: (id) =>
        Effect.sync(() => {
          kept = kept.filter((entry) => entry.id !== id);
          saved?.delete(id);
        }),
    };
  });

function changesBetween(before: Item, after: Item): readonly FieldChange[] {
  const fields = new Set([...Object.keys(before), ...Object.keys(after)]);
  const changed = [...fields].filter(
    (field) =>
      !LEFT_OUT.includes(field) &&
      JSON.stringify(before[field]) !== JSON.stringify(after[field]),
  );
  return (
    changed
      // `handledByName` says more than the `handledById` it belongs to.
      .filter(
        (field) =>
          !changed.includes(field.replace(/Id$/, 'Name')) ||
          !field.endsWith('Id'),
      )
      .map((field) => ({ field, from: before[field], to: after[field] }))
  );
}

function nameOf(item: Item): string {
  const field = NAMES.find((name) => typeof item[name] === 'string');
  return field ? String(item[field]) : item.id;
}
