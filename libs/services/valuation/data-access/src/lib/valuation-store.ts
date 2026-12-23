import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OfferRequest,
  ServiceDesk,
} from '@marketplace/services/overview/data-access';

/** More of them wouldn't change the middle. */
const ENOUGH = 60;
/** What people really offer or paid, not what they gave up on. */
const COUNTED = 'live,reserved,sold';
const SHORTEST_WORD = 3;

/** What similar things are offered and sold for. */
@Service()
export class ValuationStore {
  private readonly desk = inject(ServiceDesk);
  private readonly request = inject(OfferRequest);
  private readonly listings = inject(ListingLoader);

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.desk.listing(id);
  }

  /** Things in the same category, or things with these words. */
  similar(
    about: () => { readonly listing?: Listing; readonly words: string },
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listings.list((): ListRequest | undefined => {
      const { listing, words } = about();
      const shared = { sort: '-publishedAt', pageSize: ENOUGH };
      if (listing) {
        return {
          ...shared,
          filters: { status: COUNTED, categoryId: listing.categoryId },
        };
      }
      const text = words.trim();
      return text.length < SHORTEST_WORD
        ? undefined
        : { ...shared, text, filters: { status: COUNTED } };
    });
  }

  /** An expert says it on paper. Opens what they ask for that. */
  askExpert(listingId?: string): Promise<void> {
    return this.request.open('valuation', {}, listingId);
  }
}
