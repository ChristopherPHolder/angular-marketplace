import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  PAYOUT_STATUSES,
  Payout,
  payoutOption,
  payoutTitle,
} from '@marketplace/entities/payout/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PayoutHighlight } from '../payout-highlight/payout-highlight';

/** Payout for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payout-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PayoutHighlight,
    TextPipe,
  ],
  templateUrl: './payout-card.html',
  styleUrl: './payout-card.scss',
})
export class PayoutCard {
  readonly payout = input.required<Payout>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => payoutTitle(this.payout()));
  protected readonly status = computed(() =>
    payoutOption(PAYOUT_STATUSES, this.payout().status),
  );
}
