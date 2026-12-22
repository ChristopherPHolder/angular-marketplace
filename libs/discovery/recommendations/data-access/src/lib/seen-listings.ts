import {
  ResourceRef,
  Service,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Enough to find something again, and few enough to load at once. */
const MOST = 24;

/** What somebody looked at lately. It stays in this browser, nobody else learns about it. */
@Service()
export class SeenListings {
  private readonly loader = inject(ListingLoader);
  private readonly storage = inject(BrowserStorage);
  private readonly key = `seen:${inject(MarketStore).configuration().market}`;
  private readonly kept = signal<readonly string[]>([]);

  /** The last one first. */
  readonly ids = this.kept.asReadonly();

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

  /** Call it in the browser, once somebody has a page open. */
  remember(listingId: string): void {
    const before = this.storage.get<readonly string[]>(this.key) ?? this.ids();
    const ids = [listingId, ...before.filter((id) => id !== listingId)].slice(
      0,
      MOST,
    );
    this.kept.set(ids);
    this.storage.set(this.key, ids);
  }

  clear(): void {
    this.kept.set([]);
    this.storage.set(this.key, []);
  }
}
