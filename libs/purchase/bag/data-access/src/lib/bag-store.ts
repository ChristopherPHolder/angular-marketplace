import {
  ResourceRef,
  Service,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  MarketStore,
  PersonalStore,
  personalSetting,
  readPriceTerms,
} from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { DeliveryWish, Listing } from '@marketplace/entities/listing/model';
import {
  BagLine,
  bagItems,
  bagTotal,
  lineId,
} from '@marketplace/purchase/bag/util';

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
  private readonly found = signal(false);
  private readonly terms = personalSetting(
    inject(PersonalStore),
    'prices',
    readPriceTerms,
  );

  /** Whether we looked into this browser. Until then nobody knows what is in it. */
  readonly isReady = this.found.asReadonly();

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
      this.found.set(true);
    });
  }

  /**
   * What is in it at today's prices, and what it comes to for whoever asks.
   *
   * @param wish where it goes, once somebody knows
   */
  contents(wish: () => DeliveryWish | undefined = () => undefined) {
    const listings = this.loader.many(() =>
      this.lines().map(({ listingId }) => listingId),
    );
    const items = computed(() =>
      listings.hasValue()
        ? bagItems(this.lines(), listings.value() ?? [], {
            terms: this.terms(),
            wish: wish(),
          })
        : [],
    );
    return { listings, items, total: computed(() => bagTotal(items())) };
  }

  /** Any other one, such as the one somebody is looking at. */
  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.loader.one(id);
  }

  savedForLater(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(this.later);
  }

  /** More of the same makes one line with a higher quantity. */
  add(listingId: string, quantity = 1, variant?: string): void {
    const added: BagLine = { listingId, quantity, ...(variant && { variant }) };
    const id = lineId(added);
    const known = this.lines().find((line) => lineId(line) === id);
    this.keep({
      lines: known
        ? this.linesWith(id, known.quantity + quantity)
        : [...this.lines(), added],
      later: this.later().filter((one) => one !== listingId),
    });
    this.notifications.push({
      topic: 'bag.item-added',
      text: 'It is in your bag',
      tone: 'success',
      action: { label: 'Go to checkout', name: 'checkout.start' },
    });
  }

  /** Zero takes it out. The `id` is the one of the line, see `lineId()`. */
  changeQuantity(id: string, quantity: number): void {
    this.keep({ ...this.kept(), lines: this.linesWith(id, quantity) });
  }

  remove(id: string): void {
    this.changeQuantity(id, 0);
  }

  /**
   * Keeps the listing, also one that was never in the bag. Which version it was
   * is chosen again when it comes back.
   */
  moveToLater(id: string): void {
    const line = this.lines().find((one) => lineId(one) === id);
    this.keep({
      lines: this.linesWith(id, 0),
      later: [...new Set([...this.later(), line?.listingId ?? id])],
    });
  }

  /** After paying. What was put aside stays. */
  empty(): void {
    this.keep({ lines: [], later: this.later() });
  }

  private linesWith(id: string, quantity: number): BagLine[] {
    return this.lines()
      .map((line) => (lineId(line) === id ? { ...line, quantity } : line))
      .filter((line) => line.quantity > 0);
  }

  private keep(bag: KeptBag): void {
    this.kept.set(bag);
    this.storage.set(this.key, bag);
  }
}
