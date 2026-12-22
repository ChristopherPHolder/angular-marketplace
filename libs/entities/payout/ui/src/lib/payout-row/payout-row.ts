import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Payout } from '@marketplace/entities/payout/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PayoutLabel } from '../payout-label/payout-label';
import { PayoutTitlePipe } from '../payout-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-payout-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PayoutLabel,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-row.html',
  styleUrl: './payout-row.scss',
})
export class PayoutRow {
  readonly payout = input.required<Payout>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
