import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionTitlePipe } from '../question-title-pipe';

/** All questions as one table for paper, with sums below. */
@Component({
  selector: 'entity-question-list-sheet',
  imports: [DatePipe, NumberPipe, QuestionTitlePipe, TextPipe],
  templateUrl: './question-list-sheet.html',
  styleUrl: './question-list-sheet.scss',
})
export class QuestionListSheet {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.questions();
    return {
      helpful: all.reduce((total, one) => total + (one.helpful ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
