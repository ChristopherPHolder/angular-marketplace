import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { TimeEntry } from '@marketplace/entities/time-entry/model';

import { TimeEntryDetailPanel } from '../time-entry-detail-panel/time-entry-detail-panel';
import { TimeEntryPrintSheet } from '../time-entry-print-sheet/time-entry-print-sheet';
import { TimeEntryQuickEdit } from '../time-entry-quick-edit/time-entry-quick-edit';
import { TimeEntryActivity } from '../time-entry-activity/time-entry-activity';
import { TimeEntryFlow } from '../time-entry-flow/time-entry-flow';

/** More ways to look at one time entry. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-time-entry-inspector',
  imports: [
    TextPipe,
    TimeEntryActivity,
    TimeEntryDetailPanel,
    TimeEntryFlow,
    TimeEntryPrintSheet,
    TimeEntryQuickEdit,
  ],
  templateUrl: './time-entry-inspector.html',
  styleUrl: './time-entry-inspector.scss',
})
export class TimeEntryInspector {
  readonly timeEntry = input.required<TimeEntry>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<TimeEntry>>();

  protected readonly way = signal('');
}
