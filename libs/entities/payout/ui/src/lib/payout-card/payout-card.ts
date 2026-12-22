import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Payout } from '@marketplace/entities/payout/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PayoutHighlight } from '../payout-highlight/payout-highlight';
import { PayoutLabel } from '../payout-label/payout-label';
import { PayoutTitlePipe } from '../payout-title-pipe';

/** Payout for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payout-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PayoutHighlight,
    PayoutLabel,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-card.html',
  styleUrl: './payout-card.scss',
})
export class PayoutCard {
  readonly payout = input.required<Payout>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
