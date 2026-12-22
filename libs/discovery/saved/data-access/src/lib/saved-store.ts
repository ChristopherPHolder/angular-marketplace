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
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

interface Kept {
  readonly listings: readonly string[];
  readonly sellers: readonly string[];
}

/** What somebody wants to find again, with the newest first. */
@Service()
export class SavedStore {
  private readonly listings = inject(ListingLoader);
  private readonly sellers = inject(SellerLoader);
  private readonly storage = inject(BrowserStorage);
  private readonly key = `saved:${inject(MarketStore).configuration().market}`;
  private readonly kept = signal<Kept>({ listings: [], sellers: [] });

  readonly listingIds = computed(() => this.kept().listings);
  readonly sellerIds = computed(() => this.kept().sellers);

  constructor() {
    // The server can't know this. Both start empty, so nothing jumps while hydrating.
    afterNextRender(() => {
      const kept = this.storage.get<Kept>(this.key);
      if (kept) this.kept.set(kept);
    });
  }

  list(): ResourceRef<readonly Listing[] | undefined> {
    return this.listings.many(this.listingIds);
  }

  savedSellers(): ResourceRef<readonly Seller[] | undefined> {
    return this.sellers.many(this.sellerIds);
  }

  isSaved(listingId: string): boolean {
    return this.listingIds().includes(listingId);
  }

  /** Saves it, or lets it go. */
  toggle(listingId: string): void {
    this.keep({
      ...this.kept(),
      listings: toggled(this.listingIds(), listingId),
    });
  }

  toggleSeller(sellerId: string): void {
    this.keep({ ...this.kept(), sellers: toggled(this.sellerIds(), sellerId) });
  }

  private keep(kept: Kept): void {
    this.kept.set(kept);
    this.storage.set(this.key, kept);
  }
}

const toggled = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((one) => one !== id) : [id, ...ids];
