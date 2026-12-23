import {
  ListingCard,
  ListingHighlight,
  ListingInspector,
  ListingLabel,
  ListingRow,
  ListingSponsoredCard,
  ListingTile,
  ListingWays,
} from '@marketplace/entities/listing/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws listings. */
export const listingViews: RecordViews = {
  input: 'listing',
  inputs: 'listings',
  ways: ListingWays,
  row: ListingRow,
  card: ListingCard,
  label: ListingLabel,
  inspector: ListingInspector,
  looks: [
    ListingLabel,
    ListingHighlight,
    ListingCard,
    ListingTile,
    ListingSponsoredCard,
  ],
};
