import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionLabel } from '../question-label/question-label';
import { QuestionTitlePipe } from '../question-title-pipe';

/** One question on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-question-print-sheet',
  imports: [DatePipe, NumberPipe, QuestionLabel, QuestionTitlePipe, TextPipe],
  templateUrl: './question-print-sheet.html',
  styleUrl: './question-print-sheet.scss',
})
export class QuestionPrintSheet {
  readonly question = input.required<Question>();

  protected print(): void {
    globalThis.print?.();
  }
}
