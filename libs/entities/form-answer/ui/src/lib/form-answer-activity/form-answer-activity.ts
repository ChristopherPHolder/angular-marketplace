import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { FormAnswer } from '@marketplace/entities/form-answer/model';

import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** What happened to one answer and what is still ahead, from its dates. */
@Component({
  selector: 'entity-form-answer-activity',
  imports: [DatePipe, FormAnswerTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-answer-activity.html',
  styleUrl: './form-answer-activity.scss',
})
export class FormAnswerActivity {
  readonly formAnswer = input.required<FormAnswer>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Sent', at: this.formAnswer().sentAt }]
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
