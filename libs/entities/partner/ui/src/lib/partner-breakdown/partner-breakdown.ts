import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
  Partner,
} from '@marketplace/entities/partner/model';

/** How many partners there are of each kind and what they add up to. */
@Component({
  selector: 'entity-partner-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './partner-breakdown.html',
  styleUrl: './partner-breakdown.scss',
})
export class PartnerBreakdown {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind' | 'level'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? PARTNER_STATUSES
        : by === 'kind'
          ? PARTNER_KIND_OPTIONS
          : PARTNER_LEVEL_OPTIONS;
    const all = this.partners();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.earned?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.partners().find((one) => one.earned)?.earned?.currency ?? 'EUR',
  );
}
