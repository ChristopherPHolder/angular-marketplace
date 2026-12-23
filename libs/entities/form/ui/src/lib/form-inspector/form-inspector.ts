import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Form } from '@marketplace/entities/form/model';

import { FormDetailPanel } from '../form-detail-panel/form-detail-panel';
import { FormPrintSheet } from '../form-print-sheet/form-print-sheet';
import { FormQuickEdit } from '../form-quick-edit/form-quick-edit';
import { FormActivity } from '../form-activity/form-activity';
import { FormFlow } from '../form-flow/form-flow';

/** More ways to look at one form. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-form-inspector',
  imports: [
    FormActivity,
    FormDetailPanel,
    FormFlow,
    FormPrintSheet,
    FormQuickEdit,
    TextPipe,
  ],
  templateUrl: './form-inspector.html',
  styleUrl: './form-inspector.scss',
})
export class FormInspector {
  readonly form = input.required<Form>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Form>>();

  protected readonly way = signal('');
}
