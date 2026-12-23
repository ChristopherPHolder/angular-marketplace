import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionBoard } from '../question-board/question-board';
import { QuestionMonth } from '../question-month/question-month';
import { QuestionTimeline } from '../question-timeline/question-timeline';
import { QuestionComparison } from '../question-comparison/question-comparison';
import { QuestionBreakdown } from '../question-breakdown/question-breakdown';
import { QuestionListSheet } from '../question-list-sheet/question-list-sheet';
import { QuestionBulk } from '../question-bulk/question-bulk';

/** The questions of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-question-ways',
  imports: [
    QuestionBoard,
    QuestionBreakdown,
    QuestionBulk,
    QuestionComparison,
    QuestionListSheet,
    QuestionMonth,
    QuestionTimeline,
    TextPipe,
  ],
  templateUrl: './question-ways.html',
  styleUrl: './question-ways.scss',
})
export class QuestionWays {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Question['status'];
  }>();

  protected readonly way = signal('list');
}
