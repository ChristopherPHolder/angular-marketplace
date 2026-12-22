import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PAYOUT_SPEED_OPTIONS,
  Payout,
  payoutOption,
} from '@marketplace/entities/payout/model';

import { PayoutLabel } from '../payout-label/payout-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-payout-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, PayoutLabel, TextPipe],
  templateUrl: './payout-summary.html',
  styleUrl: './payout-summary.scss',
})
export class PayoutSummary {
  readonly payout = input.required<Payout>();

  protected readonly speedOption = computed(() =>
    payoutOption(PAYOUT_SPEED_OPTIONS, this.payout().speed),
  );
}
