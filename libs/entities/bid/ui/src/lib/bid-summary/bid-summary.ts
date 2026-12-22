import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Bid } from '@marketplace/entities/bid/model';

import { BidLabel } from '../bid-label/bid-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-bid-summary',
  imports: [BidLabel, DatePipe, Icon, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bid-summary.html',
  styleUrl: './bid-summary.scss',
})
export class BidSummary {
  readonly bid = input.required<Bid>();
}
