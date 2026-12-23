import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionDetailPanel } from '../question-detail-panel/question-detail-panel';
import { QuestionPrintSheet } from '../question-print-sheet/question-print-sheet';
import { QuestionQuickEdit } from '../question-quick-edit/question-quick-edit';
import { QuestionActivity } from '../question-activity/question-activity';
import { QuestionFlow } from '../question-flow/question-flow';

/** More ways to look at one question. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-question-inspector',
  imports: [
    QuestionActivity,
    QuestionDetailPanel,
    QuestionFlow,
    QuestionPrintSheet,
    QuestionQuickEdit,
    TextPipe,
  ],
  templateUrl: './question-inspector.html',
  styleUrl: './question-inspector.scss',
})
export class QuestionInspector {
  readonly question = input.required<Question>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Question>>();

  protected readonly way = signal('');
}
