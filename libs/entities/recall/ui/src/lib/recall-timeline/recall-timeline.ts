import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  Recall,
} from '@marketplace/entities/recall/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RecallTitlePipe } from '../recall-title-pipe';

/** Recalls in the order of started, month by month. */
@Component({
  selector: 'entity-recall-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, RecallTitlePipe, TextPipe],
  templateUrl: './recall-timeline.html',
  styleUrl: './recall-timeline.scss',
})
export class RecallTimeline {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.recalls()
      .filter((one) => one.startedAt)
      .sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Recall[]>();
    for (const one of dated) {
      const month = (one.startedAt ?? '').slice(0, 7);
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
  protected readonly RECALL_RISK_OPTIONS = RECALL_RISK_OPTIONS;
  protected readonly RECALL_REMEDY_OPTIONS = RECALL_REMEDY_OPTIONS;
}
