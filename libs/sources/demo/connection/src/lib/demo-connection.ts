import { DateTime, Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Kind, Thing } from '@marketplace/core/kinds/util';
import type { SourceError } from '@marketplace/core/sources/util';
import type { Money } from '@marketplace/toolkit/money';
import {
  Chance,
  World,
  WorldKind,
  makeWorld,
} from '@marketplace/sources/made-up/world';
import { Storage, memoryStorage } from '@marketplace/toolkit/storage';
import { DemoTable } from './demo-table';

export interface DemoOptions {
  /**
   * Everything in the demo happened shortly before. The day a market opens
   * unless somebody says otherwise.
   */
  readonly firstDay?: Date;
  /** Where changes are kept. In memory unless somebody says otherwise. */
  readonly storage?: Storage;
  readonly signIn?: DemoSignIn;
}

export interface DemoSignIn {
  /**
   * Anybody may try the demo: its people take any password, and codes are
   * shown instead of sent. Turn it off before real people come.
   */
  readonly isOpen: boolean;
  /** Who runs the markets, when the demo isn't open. */
  readonly admin?: { readonly email: string; readonly password: string };
  /** Gets a code to its owner, when the demo isn't open. */
  readonly sendCode?: (
    email: string,
    code: string,
  ) => Effect.Effect<void, SourceError>;
}

const DAY = 86_400_000;

/** What time it is, the way it is written down. */
export const rightNow: Effect.Effect<string> = Effect.map(
  DateTime.now,
  DateTime.formatIso,
);

/** What every kind of listing in here has. */
export interface ListingFacts {
  readonly id: string;
  readonly type: string;
  readonly title: string;
  readonly price: Money;
  readonly sellerId: string;
  readonly sellerName: string;
  readonly categoryName: string;
  readonly attributes: Readonly<Record<string, unknown>>;
  readonly status?: string;
}

type Named = { readonly id: string };
interface Drawer {
  readonly table: DemoTable<Named>;
  readonly nameOf: (item: Named) => string;
}

/** One market of the demo as it was on the first day. Tables are filled from this. */
export class DemoStart {
  constructor(
    readonly configuration: MarketConfiguration,
    readonly world: World,
    readonly firstDay: Date,
  ) {}

  /** In what this market is paid in, without halves of a cent. */
  money(amount: number): Money {
    return {
      amount: Math.round(amount * 100) / 100,
      currency: this.configuration.currency,
    };
  }

  /** So many days from the first day, or before it. Later on, say from when. */
  at(days: number, from: string | Date = this.firstDay): string {
    return new Date(new Date(from).getTime() + days * DAY).toISOString();
  }

  /** At that hour of that day, whatever time it is now. */
  atHour(hour: number, days: number): string {
    const date = new Date(this.at(days));
    date.setUTCHours(hour, 0, 0, 0);
    return date.toISOString();
  }

  /** When an auction is over: the same for the lot and for every bid on it. */
  auctionEnd(listingId: string, from?: string): string {
    const { market } = this.configuration;
    const chance = new Chance(`${market}/auction of ${listingId}`);
    const days = 0.1 + chance.mostlyLow(0, 12);
    return this.at(this.isWon(listingId) ? -days : days, from);
  }

  /** How many bid on it: the same for the lot and for the list of them. */
  bidsOn(listingId: string): number {
    const { market } = this.configuration;
    const chance = new Chance(`${market}/bids on ${listingId}`);
    return chance.between(this.isWon(listingId) ? 2 : 0, 14);
  }

  /** Whoever has it, or is about to, won it some time ago. */
  private isWon(listingId: string): boolean {
    const lot = this.world.listings.find(({ id }) => id === listingId);
    return lot?.status === 'reserved' || lot?.status === 'sold';
  }

  nameOf(kind: WorldKind, id: string): string {
    // Things from other sources can be meant as well, and we don't know those.
    return this.world.nameOf(kind, id) ?? id;
  }
}

/** The same market now, with what people changed since. */
export class DemoMarket extends DemoStart {
  private readonly drawers = new Map<string, Drawer>();
  private readonly start: DemoStart;

  constructor(
    configuration: MarketConfiguration,
    firstDay: Date,
    private readonly storage: Storage = memoryStorage(),
  ) {
    super(configuration, makeWorld(configuration, firstDay), firstDay);
    this.start = new DemoStart(configuration, this.world, firstDay);
  }

  /**
   * The same table every time it is asked for, filled the first time. When that is, and
   * what was asked for before, makes no difference to what is in it.
   */
  table<T extends Named>(
    kind: string,
    nameOf: (item: T) => string,
    fill: (start: DemoStart, chance: Chance) => readonly T[],
  ): DemoTable<T> {
    let drawer = this.drawers.get(kind);
    if (!drawer) {
      const items = fill(this.start, this.chanceFor(kind));
      const table = new DemoTable(items, this.savedOf<T>(kind));
      drawer = { table, nameOf } as unknown as Drawer;
      this.drawers.set(kind, drawer);
    }
    return drawer.table as unknown as DemoTable<T>;
  }

  /** The table for a kind of thing. `settle` adds the names of what it belongs to. */
  tableOf<T extends Thing, Raw>(
    { name, titleOf }: Pick<Kind<T>, 'name' | 'titleOf'>,
    first: (start: DemoStart, chance: Chance) => readonly Raw[],
    settle: (item: Raw, now: string) => T,
  ): DemoTable<T> {
    return this.table<T>(name, titleOf, (start, chance) =>
      first(start, chance).map((item) => settle(item, start.at(0))),
    );
  }

  /** What is kept so far, or nothing when nobody asked for this kind yet. */
  opened<T extends Named>(kind: string): DemoTable<T> | undefined {
    return this.drawers.get(kind)?.table as unknown as DemoTable<T> | undefined;
  }

  /** What somebody or something is called now, also after it was renamed. */
  override nameOf(kind: WorldKind, id: string): string {
    const drawer = this.drawers.get(kind);
    const item = drawer?.table.get(id);
    return drawer && item ? drawer.nameOf(item) : super.nameOf(kind, id);
  }

  /** What a listing costs and who sells it, also when it was added later. */
  listing(id: string): ListingFacts | undefined {
    const known = this.opened<ListingFacts>('listing')?.get(id);
    // Nobody may have asked for listings since the server started.
    const saved = known ?? this.savedOf<ListingFacts>('listing').get(id);
    return saved ?? this.world.listings.find((one) => one.id === id);
  }

  private savedOf<T>(kind: string) {
    const { market } = this.configuration;
    return this.storage.records<T | null>(`demo/${market}/${kind}`);
  }

  private chanceFor(what: string): Chance {
    return new Chance(`${this.configuration.market}/${what}`);
  }
}

/** Stands in for all the systems a client has. Keeps changes in `storage`. */
export class DemoConnection {
  private readonly markets = new Map<string, DemoMarket>();

  constructor(
    private readonly firstDay?: Date,
    readonly storage: Storage = memoryStorage(),
    readonly signIn: DemoSignIn = { isOpen: true },
  ) {}

  /** Two sources that name the same market share what is in it. */
  market(configuration: MarketConfiguration): DemoMarket {
    const { market } = configuration;
    const known = this.markets.get(market);
    if (known) return known;
    const firstDay = this.firstDay ?? new Date();
    const made = new DemoMarket(configuration, firstDay, this.storage);
    this.markets.set(market, made);
    return made;
  }
}

/** One per server: two of them would not see each other's changes. */
export function createDemoConnection({
  firstDay,
  storage,
  signIn,
}: DemoOptions = {}): DemoConnection {
  return new DemoConnection(firstDay, storage, signIn);
}
