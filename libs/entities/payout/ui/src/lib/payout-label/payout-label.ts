import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Payout, payoutTitle } from '@marketplace/entities/payout/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-payout-label',
  imports: [Icon, MarketLink],
  templateUrl: './payout-label.html',
  styleUrl: './payout-label.scss',
})
export class PayoutLabel {
  readonly payout = input.required<Payout>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => payoutTitle(this.payout()));
}
