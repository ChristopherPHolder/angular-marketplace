import { ResourceRef, Type } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';

/** What every record has. */
export interface AnyRecord {
  readonly id: string;
}

/** The part of a loader the records explorer needs. Every entity has one. */
export interface RecordLoader<T extends AnyRecord> {
  one(id: () => string | undefined): ResourceRef<T | undefined>;
  list(
    request: () => ListRequest | undefined,
  ): ResourceRef<Page<T> | undefined>;
}

/** Saves what somebody changed about one of them. */
export interface RecordKeeper<T extends AnyRecord> {
  change(id: string, changes: Partial<T>): Promise<T>;
}

export interface RecordChoice {
  readonly value: string;
  readonly label: string;
}

/** How a value is written in a table. */
export type RecordColumnKind =
  | 'choice'
  | 'date'
  | 'flag'
  | 'money'
  | 'number'
  | 'percentage'
  | 'rating'
  | 'status'
  | 'text';

export interface RecordColumn<Name extends string = string> {
  /** Of the field in it. */
  readonly name: Name;
  readonly label: string;
  readonly kind: RecordColumnKind;
  /** Of a number, such as `kilometer`. */
  readonly measure?: string;
}

/** How to load one kind of thing, and what is worth knowing about each. */
export interface RecordData<T extends AnyRecord = AnyRecord> {
  readonly loader: Type<RecordLoader<T>>;
  readonly repository: Type<unknown>;
  /** What one of them is called. */
  readonly label: string;
  /** What to say when they can’t be loaded. */
  readonly failed: string;
  readonly titleOf: (one: T) => string;
  /** The usual order: `-placedAt` has the newest first. */
  readonly sort: string;
  /** None for something that has no status. Its list can’t move anything on then. */
  readonly statuses?: readonly RecordChoice[];
  /** The words for what stands in its fields, by the name of the field. */
  readonly choices: Readonly<Record<string, readonly RecordChoice[]>>;
  /** What says most about one, besides its name. */
  readonly columns: readonly RecordColumn<keyof T & string>[];
}

/** What draws one kind of thing. */
export interface RecordViews {
  /** What the views call one of them: `<entity-order-row [order]="…">`. */
  readonly input: string;
  /** What the views call several of them. */
  readonly inputs: string;
  /** Several of them, in every way there is to look at them. */
  readonly ways: Type<unknown>;
  /** One line of a list. */
  readonly row: Type<unknown>;
  readonly card: Type<unknown>;
  /** Its status in a word. */
  readonly label?: Type<unknown>;
  /** Everything about one of them. */
  readonly inspector: Type<unknown>;
  /** Whether its inspector only shows and never saves. */
  readonly isReadOnly?: boolean;
  /** How it looks elsewhere in the market. */
  readonly looks: readonly Type<unknown>[];
}

/**
 * Everything there is to know about one kind of thing. The pages and widgets
 * that show it are the same for all of them.
 */
export interface RecordKind {
  readonly data: RecordData;
  readonly views: RecordViews;
}

/** One kind of thing before anything about it is loaded: what routes and links need. */
export interface RecordEntry {
  /** The name of the kind: `price-list`. */
  readonly kind: string;
  /** In the address, and the name of its list: `price-lists`. */
  readonly path: string;
  /** The name of the page about one of them: `price-list-record`. */
  readonly page: string;
  readonly label: string;
  readonly labelMany: string;
}

/** Kinds of things that belong together, such as everything about sales. */
export interface RecordGroup {
  readonly domain: string;
  readonly entries: readonly RecordEntry[];
}

/** Checks a description against its own entity, and forgets which one it was. */
export function recordData<T extends AnyRecord>(
  data: RecordData<T>,
): RecordData {
  return data as unknown as RecordData;
}

/** What stands in a field, of a record whose fields nobody knows here. */
export const fieldOf = (one: AnyRecord, name: string): unknown =>
  (one as unknown as Readonly<Record<string, unknown>>)[name];
