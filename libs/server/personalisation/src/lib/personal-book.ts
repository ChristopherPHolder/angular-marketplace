import { Context, Effect, Layer } from 'effect';
import {
  PersonalLayers,
  SettingDocument,
  Subjects,
} from '@marketplace/core/configuration/util';
import { KeptData } from '@marketplace/server/storage';
import { firstGroups } from './first-groups';

export interface Group {
  readonly id: string;
  readonly label: string;
  /** Ids of the people in it. */
  readonly members: readonly string[];
  readonly values: Subjects;
}

/** Whose settings: `market`, `group:<id>` or `person:<id>`. */
export type Owner = string;

export interface MarketBook {
  readonly market: Subjects;
  /** In order: of two groups, the later one wins. */
  readonly groups: readonly Group[];
  readonly people: ReadonlyMap<string, Subjects>;
}

interface Book {
  market: Subjects;
  groups: Group[];
  readonly people: Map<string, Subjects>;
}

/** What one person has set for themselves. More is a mistake or an attack. */
const MOST_SUBJECTS = 100;
const MOST_PEOPLE = 50_000;

/** What people of a market have from the start, by their id. */
export type FirstOf = (
  market: string,
) => ReadonlyMap<string, Subjects> | undefined;

const makePersonalBook = Effect.fnUntraced(function* (firstOf: FirstOf) {
  const storage = yield* KeptData;
  const savedIn = (market: string) =>
    storage.records<Subjects>(`${market}/personal`);
  /** What staff set for everybody and for groups, all of it under one key. */
  const sharedIn = (market: string) =>
    storage.records<Pick<Book, 'market' | 'groups'>>(
      `${market}/personal-shared`,
    );
  const books = new Map<string, Book>();
  const bookOf = (market: string): Book => {
    const known = books.get(market);
    if (known) return known;
    const shared = sharedIn(market).get('all');
    const book: Book = {
      market: shared?.market ?? {},
      groups: shared?.groups ?? [...firstGroups(market)],
      people: new Map([
        ...(firstOf(market) ?? []),
        ...savedIn(market).entries(),
      ]),
    };
    books.set(market, book);
    return book;
  };
  const forget = (market: string, id: string) => {
    bookOf(market).people.delete(id);
    savedIn(market).delete(id);
  };
  const keepShared = (market: string, { market: values, groups }: Book) =>
    sharedIn(market).set('all', { market: values, groups });

  return PersonalBook.of({
    read: (market) => Effect.sync(() => ({ ...bookOf(market) })),
    layersFor: (market, personId) =>
      Effect.sync(() => {
        const book = bookOf(market);
        const groups = personId
          ? book.groups.filter(({ members }) => members.includes(personId))
          : [];
        return {
          market: book.market,
          groups: groups.map(({ id, label, values }) => ({
            id,
            label,
            values,
          })),
          person: (personId && book.people.get(personId)) || {},
        };
      }),
    saveGroup: (market, group) =>
      Effect.sync(() => {
        const book = bookOf(market);
        const known = book.groups.find(({ id }) => id === group.id);
        const saved = { ...group, values: known?.values ?? {} };
        book.groups = known
          ? book.groups.map((one) => (one.id === group.id ? saved : one))
          : [...book.groups, saved];
        keepShared(market, book);
      }),
    removeGroup: (market, id) =>
      Effect.sync(() => {
        const book = bookOf(market);
        const before = book.groups.length;
        book.groups = book.groups.filter((one) => one.id !== id);
        keepShared(market, book);
        return book.groups.length < before;
      }),
    set: (market, owner, subject, values) =>
      Effect.sync(() => {
        const book = bookOf(market);
        if (owner === 'market') {
          book.market = changed(book.market, subject, values);
          keepShared(market, book);
          return true;
        }
        const [kind, ...rest] = owner.split(':');
        const id = rest.join(':');
        if (kind === 'group') {
          const known = book.groups.some((one) => one.id === id);
          book.groups = book.groups.map((one) =>
            one.id === id
              ? { ...one, values: changed(one.values, subject, values) }
              : one,
          );
          keepShared(market, book);
          return known;
        }
        const own = book.people.get(id) ?? {};
        const next = changed(own, subject, values);
        if (Object.keys(next).length > MOST_SUBJECTS) return false;
        // Whoever saved last is at the end, so the oldest is the first to go.
        forget(market, id);
        // Without anything left, they still don't get back what they started with.
        if (Object.keys(next).length || firstOf(market)?.has(id)) {
          book.people.set(id, next);
          savedIn(market).set(id, next);
        }
        const [oldest] = book.people.keys();
        if (book.people.size > MOST_PEOPLE) forget(market, oldest);
        return true;
      }),
  });
});

/**
 * Who belongs to which group, and what the market, the groups and people set,
 * for every market. All of it is kept.
 */
export class PersonalBook extends Context.Service<
  PersonalBook,
  {
    readonly read: (market: string) => Effect.Effect<MarketBook>;
    /** What applies to this person, and to a visitor without an id. */
    readonly layersFor: (
      market: string,
      personId?: string,
    ) => Effect.Effect<PersonalLayers>;
    /** A new one goes last. */
    readonly saveGroup: (
      market: string,
      group: Omit<Group, 'values'>,
    ) => Effect.Effect<void>;
    /** @returns `false` when there is no such group */
    readonly removeGroup: (
      market: string,
      id: string,
    ) => Effect.Effect<boolean>;
    /**
     * Sets what an owner says about a subject, or takes it back without values.
     *
     * @returns `false` when there is no such group, or no room for more
     */
    readonly set: (
      market: string,
      owner: Owner,
      subject: string,
      values?: SettingDocument,
    ) => Effect.Effect<boolean>;
  }
>()('marketplace/server/personalisation/PersonalBook') {
  static readonly layerOf = (firstOf: FirstOf = () => undefined) =>
    Layer.effect(PersonalBook, makePersonalBook(firstOf));

  static readonly layer = PersonalBook.layerOf();
}

function changed(
  subjects: Subjects,
  subject: string,
  values: SettingDocument | undefined,
): Subjects {
  const { [subject]: _, ...others } = subjects;
  return values ? { ...others, [subject]: values } : others;
}
