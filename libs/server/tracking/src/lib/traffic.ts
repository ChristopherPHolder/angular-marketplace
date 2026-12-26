import { createHash, randomUUID } from 'node:crypto';
import { Context, DateTime, Effect, Layer, Schedule } from 'effect';
import { addDays, toDay } from '@marketplace/core/reporting/util';
import { CameFrom } from '@marketplace/core/tracking/util';
import { KeptData } from '@marketplace/server/storage';
import type { Device } from '@marketplace/server/session';

/** What is counted because browsers tell us, and not because there is a record of it. */
export type CountedMetric =
  | 'views'
  | 'visitors'
  | 'bag-adds'
  | 'favorites'
  | 'shares'
  | 'widget-views'
  | 'widget-clicks';

/** What somebody did, and how they got here. Nothing says who it was. */
export interface Seen {
  readonly metric: CountedMetric;
  /** Whose shop it was in. Without one it is about the whole market. */
  readonly seller?: string;
  readonly listing?: string;
  readonly widget?: string;
  readonly from: CameFrom;
  readonly device: Device['kind'];
}

/** The same thing on the same day, all together. */
export interface DayCount extends Seen {
  /** `2026-05-04` */
  readonly day: string;
  readonly count: number;
}

/** As long as reports go back, with the year before to compare. */
const DAYS_KEPT = 3 * 366;
/** Whoever makes things up can't fill the memory or the disk with them. */
const MOST_A_DAY = 50_000;
const WRITE_EVERY = '10 seconds';

interface Book {
  readonly counts: Map<string, DayCount>;
  /** Written with the next round. */
  readonly changed: Set<string>;
  day: string;
  /** How many different things there were that day. */
  size: number;
  /** Who was here that day, so nobody can read it. Gone the day after, and never written. */
  readonly visitors: Set<string>;
  salt: string;
}

const makeTraffic = Effect.gen(function* () {
  const storage = yield* KeptData;
  const books = new Map<string, Book>();
  const recordsOf = (market: string) =>
    storage.records<DayCount>(`${market}/traffic`);

  const bookOf = (market: string): Book => {
    const known = books.get(market);
    if (known) return known;
    const book: Book = {
      counts: new Map(recordsOf(market).entries()),
      changed: new Set(),
      day: '',
      size: 0,
      visitors: new Set(),
      salt: '',
    };
    books.set(market, book);
    return book;
  };

  const startDay = (market: string, book: Book, day: string) => {
    book.day = day;
    book.salt = randomUUID();
    book.visitors.clear();
    book.size = 0;
    const first = addDays(day, -DAYS_KEPT);
    for (const [key, count] of book.counts) {
      if (count.day === day) book.size++;
      if (count.day >= first) continue;
      book.counts.delete(key);
      recordsOf(market).delete(key);
    }
  };

  const isFirstTime = (book: Book, visitor: string, seen: Seen): boolean => {
    const about = [seen.seller, seen.listing].join(' ');
    const who = createHash('sha256')
      .update(`${book.salt} ${visitor} ${about}`)
      .digest('base64');
    if (book.visitors.has(who)) return false;
    book.visitors.add(who);
    return true;
  };

  const write = Effect.sync(() => {
    for (const [market, { counts, changed }] of books) {
      for (const key of changed) {
        const count = counts.get(key);
        if (count) recordsOf(market).set(key, count);
      }
      changed.clear();
    }
  });
  yield* Effect.addFinalizer(() => write);
  yield* write.pipe(
    Effect.schedule(Schedule.spaced(WRITE_EVERY)),
    Effect.forkScoped,
  );

  return Traffic.of({
    count: Effect.fnUntraced(function* (market, visitor, all) {
      const day = toDay(DateTime.toDate(yield* DateTime.now));
      const book = bookOf(market);
      if (book.day !== day) startDay(market, book, day);
      for (const seen of all) {
        if (book.size >= MOST_A_DAY) return;
        if (seen.metric === 'visitors' && !isFirstTime(book, visitor, seen)) {
          continue;
        }
        const key = keyOf(day, seen);
        const known = book.counts.get(key);
        if (!known) book.size++;
        book.counts.set(key, {
          ...seen,
          day,
          count: (known?.count ?? 0) + 1,
        });
        book.changed.add(key);
      }
    }),
    of: (market) => Effect.sync(() => [...bookOf(market).counts.values()]),
  });
});

/**
 * How many people looked and what they did, day by day. Never who: a visitor is
 * only told apart from others for a day, and only in memory. After a restart
 * the same person can count once more that day.
 */
export class Traffic extends Context.Service<
  Traffic,
  {
    /**
     * @param visitor something that is the same all day for one browser. It is
     *   not kept
     */
    readonly count: (
      market: string,
      visitor: string,
      all: readonly Seen[],
    ) => Effect.Effect<void>;
    readonly of: (market: string) => Effect.Effect<readonly DayCount[]>;
  }
>()('marketplace/server/tracking/Traffic') {
  static readonly layer = Layer.effect(Traffic, makeTraffic);
}

const keyOf = (day: string, seen: Seen) =>
  [
    day,
    seen.metric,
    seen.from,
    seen.device,
    seen.widget ?? seen.listing ?? '',
    seen.seller ?? '',
  ].join(' ');
