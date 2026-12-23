import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { FormAnswer } from '@marketplace/entities/form-answer/model';

import { FormAnswerDetailPanel } from '../form-answer-detail-panel/form-answer-detail-panel';
import { FormAnswerPrintSheet } from '../form-answer-print-sheet/form-answer-print-sheet';
import { FormAnswerQuickEdit } from '../form-answer-quick-edit/form-answer-quick-edit';
import { FormAnswerActivity } from '../form-answer-activity/form-answer-activity';
import { FormAnswerFlow } from '../form-answer-flow/form-answer-flow';

/** More ways to look at one answer. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-form-answer-inspector',
  imports: [
    FormAnswerActivity,
    FormAnswerDetailPanel,
    FormAnswerFlow,
    FormAnswerPrintSheet,
    FormAnswerQuickEdit,
    TextPipe,
  ],
  templateUrl: './form-answer-inspector.html',
  styleUrl: './form-answer-inspector.scss',
})
export class FormAnswerInspector {
  readonly formAnswer = input.required<FormAnswer>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<FormAnswer>>();

  protected readonly way = signal('');
}
