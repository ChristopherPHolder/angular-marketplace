import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Payout } from '@marketplace/entities/payout/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PayoutTitlePipe } from '../payout-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-payout-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, PayoutTitlePipe],
  templateUrl: './payout-tile.html',
  styleUrl: './payout-tile.scss',
})
export class PayoutTile {
  readonly payout = input.required<Payout>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
