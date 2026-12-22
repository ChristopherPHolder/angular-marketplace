import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PAYOUT_STATUSES,
  Payout,
  payoutOption,
} from '@marketplace/entities/payout/model';

/** Where it stands, in a word and a color: planned, on hold, on its way, arrived, failed, cancelled. */
@Component({
  selector: 'entity-payout-label',
  imports: [Badge, TextPipe],
  templateUrl: './payout-label.html',
  styleUrl: './payout-label.scss',
})
export class PayoutLabel {
  readonly payout = input.required<Payout>();

  protected readonly status = computed(() =>
    payoutOption(PAYOUT_STATUSES, this.payout().status),
  );
}
