import { ResourceRef, Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import {
  Listing,
  LISTING_KIND,
  ListingDraft,
  ListingStatus,
} from '@marketplace/entities/listing/model';

/** What a seller has. */
@Service()
export class InventoryStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'selling/inventory';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly hears = ['listing.blocked'];

  /** These ones, in this order. */
  many(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(ids);
  }

  /** What a seller can do with this one now. Only we let something go live the first time. */
  nextOf(listing: Listing): readonly ListingStatus[] {
    if (listing.status === 'review') return ['draft'];
    return LISTING_KIND.nextOf(listing).filter(
      (status) => status !== 'expired' && status !== 'rejected',
    );
  }

  /**
   * Changes many at once, each in its own way. One that fails stops nobody else.
   *
   * @returns the ids that stayed as they were
   */
  async changeAll(
    changes: ReadonlyMap<string, Partial<ListingDraft>>,
  ): Promise<readonly string[]> {
    const ids = [...changes.keys()];
    const results = await Promise.allSettled(
      [...changes].map(([id, change]) => this.repository.change(id, change)),
    );
    this.refresh();
    return ids.filter((_, index) => results[index].status === 'rejected');
  }
}
