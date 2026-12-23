import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  RECALL_STATUSES,
  Recall,
} from '@marketplace/entities/recall/model';

/** How many recalls there are of each kind and what they add up to. */
@Component({
  selector: 'entity-recall-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './recall-breakdown.html',
  styleUrl: './recall-breakdown.scss',
})
export class RecallBreakdown {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'risk' | 'remedy'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? RECALL_STATUSES
        : by === 'risk'
          ? RECALL_RISK_OPTIONS
          : RECALL_REMEDY_OPTIONS;
    const all = this.recalls();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.sold ?? 0), 0),
      };
    });
  });
}
