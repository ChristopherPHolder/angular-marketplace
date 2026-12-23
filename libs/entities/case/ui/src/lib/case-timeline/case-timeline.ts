import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CASE_PRIORITY_OPTIONS,
  CASE_TOPIC_OPTIONS,
  Case,
} from '@marketplace/entities/case/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CaseTitlePipe } from '../case-title-pipe';

/** Cases in the order of answer until, month by month. */
@Component({
  selector: 'entity-case-timeline',
  imports: [CaseTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './case-timeline.html',
  styleUrl: './case-timeline.scss',
})
export class CaseTimeline {
  readonly cases = input.required<readonly Case[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.cases()
      .filter((one) => one.answerBy)
      .sort((a, b) => (a.answerBy ?? '').localeCompare(b.answerBy ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Case[]>();
    for (const one of dated) {
      const month = (one.answerBy ?? '').slice(0, 7);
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
  protected readonly CASE_TOPIC_OPTIONS = CASE_TOPIC_OPTIONS;
  protected readonly CASE_PRIORITY_OPTIONS = CASE_PRIORITY_OPTIONS;
}
