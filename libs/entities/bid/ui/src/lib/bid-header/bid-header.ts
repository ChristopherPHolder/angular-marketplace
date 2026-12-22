import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  BID_STATUSES,
  Bid,
  bidOption,
  bidTitle,
} from '@marketplace/entities/bid/model';

import { BidHighlight } from '../bid-highlight/bid-highlight';

/** The top of a page about one bid. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-bid-header',
  imports: [
    Badge,
    BidHighlight,
    DatePipe,
    Icon,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bid-header.html',
  styleUrl: './bid-header.scss',
})
export class BidHeader {
  readonly bid = input.required<Bid>();

  protected readonly title = computed(() => bidTitle(this.bid()));
  protected readonly status = computed(() =>
    bidOption(BID_STATUSES, this.bid().status),
  );
}
