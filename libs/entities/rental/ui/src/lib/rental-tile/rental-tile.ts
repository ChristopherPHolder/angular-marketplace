import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rental } from '@marketplace/entities/rental/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RentalTitlePipe } from '../rental-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-rental-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, RentalTitlePipe],
  templateUrl: './rental-tile.html',
  styleUrl: './rental-tile.scss',
})
export class RentalTile {
  readonly rental = input.required<Rental>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
