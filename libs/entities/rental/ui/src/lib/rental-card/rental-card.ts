import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rental } from '@marketplace/entities/rental/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RentalHighlight } from '../rental-highlight/rental-highlight';
import { RentalLabel } from '../rental-label/rental-label';
import { RentalTitlePipe } from '../rental-title-pipe';

/** Rental for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-rental-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RentalHighlight,
    RentalLabel,
    RentalTitlePipe,
    TextPipe,
  ],
  templateUrl: './rental-card.html',
  styleUrl: './rental-card.scss',
})
export class RentalCard {
  readonly rental = input.required<Rental>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
