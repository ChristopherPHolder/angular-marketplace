import { ResourceRef, Service, computed, inject } from '@angular/core';
import { PersonalStore, SAVED } from '@marketplace/core/configuration/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

/** What somebody wants to find again, with the newest first, on every device. */
@Service()
export class SavedStore {
  private readonly listings = inject(ListingLoader);
  private readonly sellers = inject(SellerLoader);
  private readonly personal = inject(PersonalStore);
  private readonly kept = computed(() => this.personal.layers().person[SAVED]);

  readonly listingIds = computed(() => idsIn(this.kept()?.['listings']), SAME);
  readonly sellerIds = computed(() => idsIn(this.kept()?.['sellers']), SAME);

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
    this.keep({ listings: toggled(this.listingIds(), listingId) });
  }

  toggleSeller(sellerId: string): void {
    this.keep({ sellers: toggled(this.sellerIds(), sellerId) });
  }

  private keep(changed: Readonly<Record<string, readonly string[]>>): void {
    this.personal.choose(SAVED, { ...this.kept(), ...changed });
  }
}

/** Another setting changed, not what is saved. Nothing is loaded again for that. */
const SAME = {
  equal: (one: readonly string[], other: readonly string[]) =>
    one.join() === other.join(),
};

/** It was stored somewhere, maybe by an older version. */
const idsIn = (value: unknown): readonly string[] =>
  Array.isArray(value) ? value.filter((id) => typeof id === 'string') : [];

const toggled = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((one) => one !== id) : [id, ...ids];
