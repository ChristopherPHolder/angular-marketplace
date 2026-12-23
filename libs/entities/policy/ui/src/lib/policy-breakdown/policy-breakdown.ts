import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  POLICY_STATUSES,
  Policy,
} from '@marketplace/entities/policy/model';

/** How many policies there are of each kind and what they add up to. */
@Component({
  selector: 'entity-policy-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './policy-breakdown.html',
  styleUrl: './policy-breakdown.scss',
})
export class PolicyBreakdown {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'area'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? POLICY_STATUSES : POLICY_AREA_OPTIONS;
    const all = this.policies();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.version ?? 0), 0),
      };
    });
  });
}
