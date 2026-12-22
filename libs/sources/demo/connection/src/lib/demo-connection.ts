import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Money } from '@marketplace/toolkit/money';
import {
  Chance,
  World,
  WorldKind,
  makeWorld,
} from '@marketplace/sources/made-up/world';
import { DemoTable } from './demo-table';

export interface DemoOptions {
  /** What time it is. Everything in the demo happened shortly before. */
  readonly now?: () => Date;
}

const DAY = 86_400_000;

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
    readonly now: () => Date,
  ) {}

  /** In what this market is paid in, without halves of a cent. */
  money(amount: number): Money {
    return {
      amount: Math.round(amount * 100) / 100,
      currency: this.configuration.currency,
    };
  }

  /** So many days from now, or before now. */
  at(days: number): string {
    return new Date(this.now().getTime() + days * DAY).toISOString();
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

  constructor(configuration: MarketConfiguration, now: () => Date) {
    const firstDay = now();
    super(configuration, makeWorld(configuration, firstDay), now);
    this.start = new DemoStart(configuration, this.world, () => firstDay);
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
      drawer = { table: new DemoTable(items), nameOf } as unknown as Drawer;
      this.drawers.set(kind, drawer);
    }
    return drawer.table as unknown as DemoTable<T>;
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
    return known ?? this.world.listings.find((one) => one.id === id);
  }

  private chanceFor(what: string): Chance {
    return new Chance(`${this.configuration.market}/${what}`);
  }
}

/** Stands in for all the systems a client has. Keeps everything in memory. */
export class DemoConnection {
  private readonly markets = new Map<string, DemoMarket>();

  constructor(private readonly now: () => Date) {}

  /** Two sources that name the same market share what is in it. */
  market(configuration: MarketConfiguration): DemoMarket {
    const { market } = configuration;
    const known = this.markets.get(market);
    if (known) return known;
    const made = new DemoMarket(configuration, this.now);
    this.markets.set(market, made);
    return made;
  }
}

/** One per server: two of them would not see each other's changes. */
export function createDemoConnection({
  now = () => new Date(),
}: DemoOptions = {}): DemoConnection {
  return new DemoConnection(now);
}
