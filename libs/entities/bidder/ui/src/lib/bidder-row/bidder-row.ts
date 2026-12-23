import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BIDDER_WAY_OPTIONS,
  Bidder,
  bidderOption,
} from '@marketplace/entities/bidder/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidderLabel } from '../bidder-label/bidder-label';
import { BidderTitlePipe } from '../bidder-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-bidder-row',
  imports: [
    Badge,
    BidderLabel,
    BidderTitlePipe,
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bidder-row.html',
  styleUrl: './bidder-row.scss',
})
export class BidderRow {
  readonly bidder = input.required<Bidder>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly wayOption = computed(() =>
    bidderOption(BIDDER_WAY_OPTIONS, this.bidder().way),
  );
}
