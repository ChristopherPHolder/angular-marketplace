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
  PAYOUT_STATUSES,
  Payout,
  payoutOption,
} from '@marketplace/entities/payout/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-payout-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './payout-summary.html',
  styleUrl: './payout-summary.scss',
})
export class PayoutSummary {
  readonly payout = input.required<Payout>();

  protected readonly status = computed(() =>
    payoutOption(PAYOUT_STATUSES, this.payout().status),
  );
  protected readonly speedOption = computed(() =>
    payoutOption(PAYOUT_SPEED_OPTIONS, this.payout().speed),
  );
}
