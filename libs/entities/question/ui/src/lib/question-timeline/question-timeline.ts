import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuestionTitlePipe } from '../question-title-pipe';

/** Questions in the order of asked, month by month. */
@Component({
  selector: 'entity-question-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, QuestionTitlePipe, TextPipe],
  templateUrl: './question-timeline.html',
  styleUrl: './question-timeline.scss',
})
export class QuestionTimeline {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.questions()
      .filter((one) => one.askedAt)
      .sort((a, b) => (a.askedAt ?? '').localeCompare(b.askedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Question[]>();
    for (const one of dated) {
      const month = (one.askedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
