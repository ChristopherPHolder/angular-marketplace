import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** Policies in the order of applies from, month by month. */
@Component({
  selector: 'entity-policy-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-timeline.html',
  styleUrl: './policy-timeline.scss',
})
export class PolicyTimeline {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.policies()
      .filter((one) => one.effectiveAt)
      .sort((a, b) => (a.effectiveAt ?? '').localeCompare(b.effectiveAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Policy[]>();
    for (const one of dated) {
      const month = (one.effectiveAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly POLICY_AREA_OPTIONS = POLICY_AREA_OPTIONS;
}
