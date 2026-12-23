import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Incident } from '@marketplace/entities/incident/model';

import { IncidentDetailPanel } from '../incident-detail-panel/incident-detail-panel';
import { IncidentPrintSheet } from '../incident-print-sheet/incident-print-sheet';
import { IncidentQuickEdit } from '../incident-quick-edit/incident-quick-edit';
import { IncidentActivity } from '../incident-activity/incident-activity';
import { IncidentFlow } from '../incident-flow/incident-flow';

/** More ways to look at one incident. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-incident-inspector',
  imports: [
    IncidentActivity,
    IncidentDetailPanel,
    IncidentFlow,
    IncidentPrintSheet,
    IncidentQuickEdit,
    TextPipe,
  ],
  templateUrl: './incident-inspector.html',
  styleUrl: './incident-inspector.scss',
})
export class IncidentInspector {
  readonly incident = input.required<Incident>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Incident>>();

  protected readonly way = signal('');
}
