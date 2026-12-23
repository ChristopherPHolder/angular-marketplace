import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Incident } from '@marketplace/entities/incident/model';

import { IncidentBoard } from '../incident-board/incident-board';
import { IncidentMonth } from '../incident-month/incident-month';
import { IncidentTimeline } from '../incident-timeline/incident-timeline';
import { IncidentComparison } from '../incident-comparison/incident-comparison';
import { IncidentBreakdown } from '../incident-breakdown/incident-breakdown';
import { IncidentListSheet } from '../incident-list-sheet/incident-list-sheet';
import { IncidentBulk } from '../incident-bulk/incident-bulk';

/** The incidents of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-incident-ways',
  imports: [
    IncidentBoard,
    IncidentBreakdown,
    IncidentBulk,
    IncidentComparison,
    IncidentListSheet,
    IncidentMonth,
    IncidentTimeline,
    TextPipe,
  ],
  templateUrl: './incident-ways.html',
  styleUrl: './incident-ways.scss',
})
export class IncidentWays {
  readonly incidents = input.required<readonly Incident[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Incident['status'];
  }>();

  protected readonly way = signal('list');
}
