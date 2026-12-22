import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { BID_STATUSES, Bid, bidOption } from '@marketplace/entities/bid/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-bid-summary',
  imports: [Badge, DatePipe, Icon, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bid-summary.html',
  styleUrl: './bid-summary.scss',
})
export class BidSummary {
  readonly bid = input.required<Bid>();

  protected readonly status = computed(() =>
    bidOption(BID_STATUSES, this.bid().status),
  );
}
