import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { FormAnswer } from '@marketplace/entities/form-answer/model';

import { FormAnswerBoard } from '../form-answer-board/form-answer-board';
import { FormAnswerMonth } from '../form-answer-month/form-answer-month';
import { FormAnswerTimeline } from '../form-answer-timeline/form-answer-timeline';
import { FormAnswerComparison } from '../form-answer-comparison/form-answer-comparison';
import { FormAnswerBreakdown } from '../form-answer-breakdown/form-answer-breakdown';
import { FormAnswerListSheet } from '../form-answer-list-sheet/form-answer-list-sheet';
import { FormAnswerBulk } from '../form-answer-bulk/form-answer-bulk';

/** The answers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-form-answer-ways',
  imports: [
    FormAnswerBoard,
    FormAnswerBreakdown,
    FormAnswerBulk,
    FormAnswerComparison,
    FormAnswerListSheet,
    FormAnswerMonth,
    FormAnswerTimeline,
    TextPipe,
  ],
  templateUrl: './form-answer-ways.html',
  styleUrl: './form-answer-ways.scss',
})
export class FormAnswerWays {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: FormAnswer['status'];
  }>();

  protected readonly way = signal('list');
}
