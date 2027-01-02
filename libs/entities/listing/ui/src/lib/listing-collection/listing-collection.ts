import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { KeptParts } from '@marketplace/core/configuration/util';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  Arrangement,
  ArrangementName,
  Each,
} from '@marketplace/core/layout/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { openingAListing } from '@marketplace/interactions/opening-a-listing';
import { SsrCache } from '@push-based/ngstream-ssr-cache';
import { ListingButtons } from '../listing-buttons/listing-buttons';
import { ListingCard } from '../listing-card/listing-card';
import { ListingChipCard } from '../listing-chip-card/listing-chip-card';
import { ListingDetailedCard } from '../listing-detailed-card/listing-detailed-card';
import { ListingHorizontalCard } from '../listing-horizontal-card/listing-horizontal-card';
import { ListingMinimalCard } from '../listing-minimal-card/listing-minimal-card';
import { ListingOverlayCard } from '../listing-overlay-card/listing-overlay-card';
import { ListingPhotoCard } from '../listing-photo-card/listing-photo-card';
import { ListingQuickView } from '../listing-quick-view/listing-quick-view';
import { ListingRow } from '../listing-row/listing-row';

/** How one of the listings looks. */
export type ListingCardName =
  | 'card'
  | 'chips'
  | 'photo'
  | 'minimal'
  | 'overlay'
  | 'row'
  | 'horizontal'
  | 'detailed';

/** What a market calls them in the options of a widget. */
const CHOSEN_CARDS: Readonly<Record<string, ListingCardName>> = {
  simple: 'minimal',
  'with-facts': 'card',
  'with-chips': 'chips',
  'photo-first': 'photo',
};

/** The card a market chose, or none where that is up to the arrangement. */
export function chosenCard(choice: string): ListingCardName | undefined {
  return CHOSEN_CARDS[choice];
}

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
 *   [all]="listings()"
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
    ListingChipCard,
    ListingDetailedCard,
    ListingHorizontalCard,
    ListingMinimalCard,
    ListingOverlayCard,
    ListingPhotoCard,
    ListingQuickView,
    ListingRow,
    SsrCache,
  ],
  templateUrl: './listing-collection.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ListingCollection {
  readonly all = input.required<readonly Listing[]>();
  /** What they are together, for people who can't see them. */
  readonly label = input.required<string>();
  readonly like = input<ArrangementName>('grid');
  /** Another card than the usual one of the arrangement. */
  readonly card = input<ListingCardName>();
  /** The page of a listing without its id. Nothing leads anywhere without it. */
  readonly link = input<string>();
  /** Whether a card with chips has buttons to save and compare it. Others have a heart. */
  readonly buttons = input(false, { transform: booleanAttribute });
  /** Whether a card with chips says who sells it. */
  readonly seller = input(false, { transform: booleanAttribute });
  /** Whether one of the buttons shows more of it right here. */
  readonly quickView = input(false, { transform: booleanAttribute });
  /** For a carousel in a narrow place: one at a time. */
  readonly single = input(false, { transform: booleanAttribute });
  /** Where there is room, see `<core-arrangement columns>`. As many as fit with 0. */
  readonly columns = input(0, { transform: numberAttribute });
  /** For a fixed number of listings, see `<core-arrangement even>`. */
  readonly even = input(false, { transform: booleanAttribute });

  protected readonly shownCard = computed(
    () => this.card() ?? USUAL_CARDS[this.like()],
  );
  private readonly interactions = inject(Interactions);
  /** Where the market chose that, a click on a card shows it right here. */
  protected readonly opensHere = computed(
    () => this.interactions.choice(openingAListing) === 'quick-view',
  );
  protected readonly viewing = signal<Listing | undefined>(undefined);
  /** In a carousel a finger moves the carousel. */
  protected readonly swiping = computed(() =>
    this.like() === 'carousel' ? 'nothing' : '',
  );
  protected readonly isSmall = computed(() =>
    SMALL_CARDS.includes(this.shownCard()),
  );

  private readonly kept = inject(KeptParts);

  /**
   * What the server keeps the card of a listing under, of the cards that show
   * the same to everybody. Never one of an auction: it counts down to its end.
   */
  protected keptAs(listing: Listing, path: string | undefined): string | false {
    return (
      listing.endsAt === undefined &&
      this.kept.as(listing, path, this.opensHere(), this.swiping())
    );
  }
}
