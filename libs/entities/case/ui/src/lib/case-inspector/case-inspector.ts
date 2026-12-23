import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Case } from '@marketplace/entities/case/model';

import { CaseDetailPanel } from '../case-detail-panel/case-detail-panel';
import { CasePrintSheet } from '../case-print-sheet/case-print-sheet';
import { CaseQuickEdit } from '../case-quick-edit/case-quick-edit';
import { CaseActivity } from '../case-activity/case-activity';
import { CaseFlow } from '../case-flow/case-flow';

/** More ways to look at one case. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-case-inspector',
  imports: [
    CaseActivity,
    CaseDetailPanel,
    CaseFlow,
    CasePrintSheet,
    CaseQuickEdit,
    TextPipe,
  ],
  templateUrl: './case-inspector.html',
  styleUrl: './case-inspector.scss',
})
export class CaseInspector {
  readonly case = input.required<Case>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Case>>();

  protected readonly way = signal('');
}
