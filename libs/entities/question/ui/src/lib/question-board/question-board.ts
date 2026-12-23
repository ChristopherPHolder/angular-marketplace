import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  QUESTION_STATUSES,
  Question,
} from '@marketplace/entities/question/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuestionTitlePipe } from '../question-title-pipe';

/** Questions in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-question-board',
  imports: [DatePipe, MarketLink, NumberPipe, QuestionTitlePipe, TextPipe],
  templateUrl: './question-board.html',
  styleUrl: './question-board.scss',
})
export class QuestionBoard {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    QUESTION_STATUSES.map((status) => {
      const all = this.questions().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.helpful ?? 0), 0),
      };
    }),
  );
}
