import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';

/** How many claims there are of each kind and what they add up to. */
@Component({
  selector: 'entity-claim-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './claim-breakdown.html',
  styleUrl: './claim-breakdown.scss',
})
export class ClaimBreakdown {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'reason' | 'wish'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? CLAIM_STATUSES
        : by === 'reason'
          ? CLAIM_REASON_OPTIONS
          : CLAIM_WISH_OPTIONS;
    const all = this.claims();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.claims().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
