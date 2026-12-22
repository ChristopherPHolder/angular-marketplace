import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListingSaleMode,
  isListingAvailable,
  listingTitle,
} from '@marketplace/entities/listing/model';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ListingDetailsPageFacts } from '../listing-details-page-facts/listing-details-page-facts';
import { ListingDetailsPageHeading } from '../listing-details-page-heading/listing-details-page-heading';
import { ListingDetailsPageMedia } from '../listing-details-page-media/listing-details-page-media';
import { ListingDetailsPageRelated } from '../listing-details-page-related/listing-details-page-related';
import { ListingDetailsPageSkeleton } from '../listing-details-page-skeleton/listing-details-page-skeleton';
import { ListingDetailsPageStory } from '../listing-details-page-story/listing-details-page-story';

/** How something is sold for these to make sense, and the widget that does the same. */
const BUYING: Readonly<
  Record<
    string,
    { readonly modes: readonly ListingSaleMode[]; readonly widget?: string }
  >
> = {
  'bag.add': {
    modes: ['fixed-price', 'offers'],
    widget: 'purchase/bag/buy-box',
  },
  'offer.start': { modes: ['offers'], widget: 'purchase/offers/offer-button' },
  'message.start': { modes: ['rental', 'booking', 'contact'] },
};

const ACTIONS: readonly MenuAction[] = [
  { name: 'bag.add', label: 'Add to bag', icon: 'bag', isMain: true },
  { name: 'offer.start', label: 'Make an offer', icon: 'tag', isMain: true },
  {
    name: 'message.start',
    label: 'Write a message',
    icon: 'message',
    isMain: true,
  },
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
  { name: 'compare.add', label: 'Compare', icon: 'copy' },
  { name: 'report.start', label: 'Report it', icon: 'flag' },
];

/** Everything about it, from the seller and from us. */
@Component({
  selector: 'listing-listing-details-page',
  imports: [
    ActionsMenu,
    ListingDetailsPageFacts,
    ListingDetailsPageHeading,
    ListingDetailsPageMedia,
    ListingDetailsPageRelated,
    ListingDetailsPageSkeleton,
    ListingDetailsPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './listing-details-page.html',
})
export class ListingDetailsPage {
  private readonly store = inject(DetailsStore);

  private readonly market = inject(MarketStore);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  /** Only what fits how it is sold, and what no widget on the page does already. */
  protected readonly actions = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const page =
      this.market.configuration().pages['listing/details/listing-details'];
    const placed = Object.values(page?.slots ?? {})
      .flat()
      .flatMap(({ widgets }) => widgets.map(({ widget }) => widget));
    return ACTIONS.filter(({ name }) => {
      const buying = BUYING[name];
      if (!buying) return true;
      const isFor =
        listing &&
        isListingAvailable(listing) &&
        buying.modes.includes(listing.saleMode);
      return isFor && !placed.includes(buying.widget ?? '');
    });
  });

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? listingTitle(listing) : 'Listing details',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
