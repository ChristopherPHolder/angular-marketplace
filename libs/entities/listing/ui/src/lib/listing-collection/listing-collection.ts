import { Component, booleanAttribute, computed, input } from '@angular/core';
import {
  Arrangement,
  ArrangementName,
  Each,
} from '@marketplace/core/layout/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingButtons } from '../listing-buttons/listing-buttons';
import { ListingCard } from '../listing-card/listing-card';
import { ListingDetailedCard } from '../listing-detailed-card/listing-detailed-card';
import { ListingHorizontalCard } from '../listing-horizontal-card/listing-horizontal-card';
import { ListingMinimalCard } from '../listing-minimal-card/listing-minimal-card';
import { ListingOverlayCard } from '../listing-overlay-card/listing-overlay-card';
import { ListingRow } from '../listing-row/listing-row';

/** How one of the listings looks. */
export type ListingCardName =
  | 'card'
  | 'minimal'
  | 'overlay'
  | 'row'
  | 'horizontal'
  | 'detailed';

/** The card that fits an arrangement best. */
const USUAL_CARDS: Readonly<Record<ArrangementName, ListingCardName>> = {
  grid: 'minimal',
  'large-tiles': 'card',
  mosaic: 'overlay',
  masonry: 'minimal',
  wall: 'overlay',
  rows: 'row',
  carousel: 'card',
};
const SMALL_CARDS: readonly ListingCardName[] = ['minimal', 'overlay'];

/**
 * Several listings, in one of the usual arrangements and with a card that fits it:
 *
 * ```html
 * <entity-listing-collection
 *   like="carousel"
 *   link="listing/details"
 *   [label]="'Similar listings' | text"
 *   [listings]="listings()"
 * />
 * ```
 */
@Component({
  selector: 'entity-listing-collection',
  imports: [
    Arrangement,
    Each,
    ListingButtons,
    ListingCard,
    ListingDetailedCard,
    ListingHorizontalCard,
    ListingMinimalCard,
    ListingOverlayCard,
    ListingRow,
  ],
  templateUrl: './listing-collection.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ListingCollection {
  readonly listings = input.required<readonly Listing[]>();
  /** What they are together, for people who can't see them. */
  readonly label = input.required<string>();
  readonly like = input<ArrangementName>('grid');
  /** Another card than the usual one of the arrangement. */
  readonly card = input<ListingCardName>();
  /** The page of a listing without its id. Nothing leads anywhere without it. */
  readonly link = input<string>();
  /** Whether a full card has buttons to save and compare it. */
  readonly buttons = input(false, { transform: booleanAttribute });
  /** For a fixed number of listings, see `<core-arrangement even>`. */
  readonly even = input(false, { transform: booleanAttribute });

  protected readonly shownCard = computed(
    () => this.card() ?? USUAL_CARDS[this.like()],
  );
  protected readonly isSmall = computed(() =>
    SMALL_CARDS.includes(this.shownCard()),
  );
}
