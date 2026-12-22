import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  Listing,
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { PriceLabel } from '@marketplace/entities/price/ui';

/** Looks like what people will hold in their hands: the day on the stub, the rest beside it. */
@Component({
  selector: 'entity-listing-ticket-card',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    Opening,
    PriceLabel,
    TextPipe,
  ],
  templateUrl: './listing-ticket-card.html',
  styleUrl: './listing-ticket-card.scss',
})
export class ListingTicketCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly price = computed(() => listingPrice(this.listing()));
}
