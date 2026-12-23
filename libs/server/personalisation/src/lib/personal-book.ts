import {
  PersonalLayers,
  SettingDocument,
  Subjects,
} from '@marketplace/core/configuration/util';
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
export const MOST_SUBJECTS = 100;
const MOST_PEOPLE = 5000;

/**
 * Who belongs to which group, and what the market, the groups and people set,
 * for every market, in memory. A real one keeps it in a database.
 */
export class PersonalBook {
  private readonly books = new Map<string, Book>();

  read(market: string): MarketBook {
    return this.bookOf(market);
  }

  /** What applies to this person, and to a visitor without an id. */
  layersFor(market: string, personId?: string): PersonalLayers {
    const book = this.bookOf(market);
    const groups = personId
      ? book.groups.filter(({ members }) => members.includes(personId))
      : [];
    return {
      market: book.market,
      groups: groups.map(({ id, label, values }) => ({ id, label, values })),
      person: (personId && book.people.get(personId)) || {},
    };
  }

  /** A new one goes last. */
  saveGroup(market: string, group: Omit<Group, 'values'>): void {
    const book = this.bookOf(market);
    const known = book.groups.find(({ id }) => id === group.id);
    const saved = { ...group, values: known?.values ?? {} };
    book.groups = known
      ? book.groups.map((one) => (one.id === group.id ? saved : one))
      : [...book.groups, saved];
  }

  removeGroup(market: string, id: string): boolean {
    const book = this.bookOf(market);
    const before = book.groups.length;
    book.groups = book.groups.filter((one) => one.id !== id);
    return book.groups.length < before;
  }

  /**
   * Sets what an owner says about a subject, or takes it back without values.
   *
   * @returns `false` when there is no such group, or no room for more
   */
  set(
    market: string,
    owner: Owner,
    subject: string,
    values: SettingDocument | undefined,
  ): boolean {
    const book = this.bookOf(market);
    if (owner === 'market') {
      book.market = changed(book.market, subject, values);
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
      return known;
    }
    const own = book.people.get(id) ?? {};
    const next = changed(own, subject, values);
    if (Object.keys(next).length > MOST_SUBJECTS) return false;
    // Whoever saved last is at the end, so the oldest is the first to go.
    book.people.delete(id);
    if (Object.keys(next).length) book.people.set(id, next);
    const [oldest] = book.people.keys();
    if (book.people.size > MOST_PEOPLE) book.people.delete(oldest);
    return true;
  }

  private bookOf(market: string): Book {
    const known = this.books.get(market);
    if (known) return known;
    const book: Book = {
      market: {},
      groups: [...firstGroups(market)],
      people: new Map(),
    };
    this.books.set(market, book);
    return book;
  }
}

function changed(
  subjects: Subjects,
  subject: string,
  values: SettingDocument | undefined,
): Subjects {
  const { [subject]: _, ...others } = subjects;
  return values ? { ...others, [subject]: values } : others;
}
