import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionTitlePipe } from '../question-title-pipe';

/** What happened to one question and what is still ahead, from its dates. */
@Component({
  selector: 'entity-question-activity',
  imports: [DatePipe, NumberPipe, QuestionTitlePipe, TextPipe],
  templateUrl: './question-activity.html',
  styleUrl: './question-activity.scss',
})
export class QuestionActivity {
  readonly question = input.required<Question>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Asked', at: this.question().askedAt },
      { label: 'Answered', at: this.question().answeredAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
