import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  Case,
} from '@marketplace/entities/case/model';

/** How many cases there are of each kind and what they add up to. */
@Component({
  selector: 'entity-case-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './case-breakdown.html',
  styleUrl: './case-breakdown.scss',
})
export class CaseBreakdown {
  readonly cases = input.required<readonly Case[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'topic' | 'priority'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? CASE_STATUSES
        : by === 'topic'
          ? CASE_TOPIC_OPTIONS
          : CASE_PRIORITY_OPTIONS;
    const all = this.cases();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.satisfaction ?? 0), 0),
      };
    });
  });
}
