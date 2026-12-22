import {
  ResourceRef,
  Service,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { BagLine } from './bag-line';

interface KeptBag {
  readonly lines: readonly BagLine[];
  /** Ids of what somebody wants to think about. */
  readonly later: readonly string[];
}

const EMPTY: KeptBag = { lines: [], later: [] };

/** What somebody is about to buy. Remembered in this browser until it is paid. */
@Service()
export class BagStore {
  private readonly loader = inject(ListingLoader);
  private readonly notifications = inject(Notifications);
  private readonly storage = inject(BrowserStorage);
  private readonly key = `bag:${inject(MarketStore).configuration().market}`;
  private readonly kept = signal<KeptBag>(EMPTY);

  readonly lines = computed(() => this.kept().lines);
  readonly later = computed(() => this.kept().later);
  /** How many things, for the number on the button. */
  readonly count = computed(() =>
    this.lines().reduce((sum, { quantity }) => sum + quantity, 0),
  );

  constructor() {
    // The server can't know this. Both start empty, so nothing jumps while hydrating.
    afterNextRender(() => {
      const kept = this.storage.get<KeptBag>(this.key);
      if (kept) this.kept.set(kept);
    });
  }

  /** The listings behind the lines, at today's prices. Put them together with `bagItems()`. */
  listings(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(() =>
      this.lines().map(({ listingId }) => listingId),
    );
  }

  /** Any other one, such as the one somebody is looking at. */
  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.loader.one(id);
  }

  savedForLater(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(this.later);
  }

  /** More of the same makes one line with a higher quantity. */
  add(listingId: string, quantity = 1): void {
    const known = this.lines().find((line) => line.listingId === listingId);
    this.keep({
      lines: known
        ? this.linesWith(listingId, known.quantity + quantity)
        : [...this.lines(), { listingId, quantity }],
      later: this.later().filter((id) => id !== listingId),
    });
    this.notifications.push({
      topic: 'bag.item-added',
      text: 'It is in your bag',
      tone: 'success',
      action: { label: 'Go to checkout', name: 'checkout.start' },
    });
  }

  /** Zero takes it out. */
  changeQuantity(listingId: string, quantity: number): void {
    this.keep({ ...this.kept(), lines: this.linesWith(listingId, quantity) });
  }

  remove(listingId: string): void {
    this.changeQuantity(listingId, 0);
  }

  moveToLater(listingId: string): void {
    this.keep({
      lines: this.linesWith(listingId, 0),
      later: [...new Set([...this.later(), listingId])],
    });
  }

  /** After paying. What was put aside stays. */
  empty(): void {
    this.keep({ lines: [], later: this.later() });
  }

  private linesWith(listingId: string, quantity: number): BagLine[] {
    return this.lines()
      .map((line) =>
        line.listingId === listingId ? { ...line, quantity } : line,
      )
      .filter((line) => line.quantity > 0);
  }

  private keep(bag: KeptBag): void {
    this.kept.set(bag);
    this.storage.set(this.key, bag);
  }
}
