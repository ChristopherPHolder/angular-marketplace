import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Bid } from '@marketplace/entities/bid/model';

import { BidHighlight } from '../bid-highlight/bid-highlight';
import { BidLabel } from '../bid-label/bid-label';
import { BidTitlePipe } from '../bid-title-pipe';

/** The top of a page about one bid. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-bid-header',
  imports: [
    BidHighlight,
    BidLabel,
    BidTitlePipe,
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
}
