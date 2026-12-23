import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Absence } from '@marketplace/entities/absence/model';

import { AbsenceDetailPanel } from '../absence-detail-panel/absence-detail-panel';
import { AbsencePrintSheet } from '../absence-print-sheet/absence-print-sheet';
import { AbsenceQuickEdit } from '../absence-quick-edit/absence-quick-edit';
import { AbsenceActivity } from '../absence-activity/absence-activity';
import { AbsenceFlow } from '../absence-flow/absence-flow';

/** More ways to look at one absence. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-absence-inspector',
  imports: [
    AbsenceActivity,
    AbsenceDetailPanel,
    AbsenceFlow,
    AbsencePrintSheet,
    AbsenceQuickEdit,
    TextPipe,
  ],
  templateUrl: './absence-inspector.html',
  styleUrl: './absence-inspector.scss',
})
export class AbsenceInspector {
  readonly absence = input.required<Absence>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Absence>>();

  protected readonly way = signal('');
}
