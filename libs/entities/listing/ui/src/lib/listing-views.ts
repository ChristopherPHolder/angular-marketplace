import { KindViews } from '@marketplace/core/kinds/util';
import { Listing, LISTING_KIND } from '@marketplace/entities/listing/model';
import { ListingHighlight } from './listing-highlight/listing-highlight';
import { ListingCollection } from './listing-collection/listing-collection';
import { ListingFacts } from './listing-facts/listing-facts';
import { ListingPictures } from './listing-pictures/listing-pictures';
import { ListingStory } from './listing-story/listing-story';
import { ListingPriceTag } from './listing-price-tag/listing-price-tag';

/** What only listings have, for the views and pages that all kinds share. */
export const LISTING_VIEWS: KindViews<Listing> = {
  kind: LISTING_KIND,
  highlight: ListingHighlight,
  page: {
    media: ListingPictures,
    summary: ListingPriceTag,
    facts: ListingFacts,
    story: ListingStory,
  },
  collection: ListingCollection,
  hasWidgets: true,
};
