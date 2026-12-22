import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Payout, payoutTitle } from '@marketplace/entities/payout/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-payout-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './payout-tile.html',
  styleUrl: './payout-tile.scss',
})
export class PayoutTile {
  readonly payout = input.required<Payout>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => payoutTitle(this.payout()));
}
