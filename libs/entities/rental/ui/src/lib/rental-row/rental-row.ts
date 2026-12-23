import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rental } from '@marketplace/entities/rental/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RentalLabel } from '../rental-label/rental-label';
import { RentalTitlePipe } from '../rental-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-rental-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    RentalLabel,
    RentalTitlePipe,
    TextPipe,
  ],
  templateUrl: './rental-row.html',
  styleUrl: './rental-row.scss',
})
export class RentalRow {
  readonly rental = input.required<Rental>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
