import {
  ResourceRef,
  Service,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** More than this don't fit beside each other. */
export const MOST_TO_COMPARE = 4;

/** The listings somebody puts side by side. */
@Service()
export class CompareStore {
  private readonly loader = inject(ListingLoader);
  private readonly storage = inject(BrowserStorage);
  private readonly key = `compare:${inject(MarketStore).configuration().market}`;
  private readonly kept = signal<readonly string[]>([]);

  readonly ids = this.kept.asReadonly();
  readonly isFull = computed(() => this.ids().length >= MOST_TO_COMPARE);

  constructor() {
    // The server can't know this. Both start empty, so nothing jumps while hydrating.
    afterNextRender(() => {
      const kept = this.storage.get<readonly string[]>(this.key);
      if (kept) this.kept.set(kept);
    });
  }

  list(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(this.ids);
  }

  /** When there is no room, the one that was there longest makes way. */
  add(listingId: string): void {
    if (this.ids().includes(listingId)) return;
    this.keep([...this.ids(), listingId].slice(-MOST_TO_COMPARE));
  }

  remove(listingId: string): void {
    this.keep(this.ids().filter((id) => id !== listingId));
  }

  clear(): void {
    this.keep([]);
  }

  private keep(ids: readonly string[]): void {
    this.kept.set(ids);
    this.storage.set(this.key, ids);
  }
}
