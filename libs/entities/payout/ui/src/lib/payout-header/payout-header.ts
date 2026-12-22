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
  PAYOUT_STATUSES,
  Payout,
  payoutOption,
  payoutTitle,
} from '@marketplace/entities/payout/model';

import { PayoutHighlight } from '../payout-highlight/payout-highlight';

/** The top of a page about one payout. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payout-header',
  imports: [
    Badge,
    DatePipe,
    Icon,
    MoneyPipe,
    NumberPipe,
    PayoutHighlight,
    TextPipe,
  ],
  templateUrl: './payout-header.html',
  styleUrl: './payout-header.scss',
})
export class PayoutHeader {
  readonly payout = input.required<Payout>();

  protected readonly title = computed(() => payoutTitle(this.payout()));
  protected readonly status = computed(() =>
    payoutOption(PAYOUT_STATUSES, this.payout().status),
  );
}
