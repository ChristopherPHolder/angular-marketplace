import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Payout } from '@marketplace/entities/payout/model';

import { PayoutHighlight } from '../payout-highlight/payout-highlight';
import { PayoutLabel } from '../payout-label/payout-label';
import { PayoutTitlePipe } from '../payout-title-pipe';

/** The top of a page about one payout. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payout-header',
  imports: [
    DatePipe,
    Icon,
    MoneyPipe,
    NumberPipe,
    PayoutHighlight,
    PayoutLabel,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-header.html',
  styleUrl: './payout-header.scss',
})
export class PayoutHeader {
  readonly payout = input.required<Payout>();
}
