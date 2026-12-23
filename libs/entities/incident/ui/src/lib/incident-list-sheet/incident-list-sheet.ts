import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';

import { IncidentTitlePipe } from '../incident-title-pipe';

/** All incidents as one table for paper, with sums below. */
@Component({
  selector: 'entity-incident-list-sheet',
  imports: [DatePipe, IncidentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './incident-list-sheet.html',
  styleUrl: './incident-list-sheet.scss',
})
export class IncidentListSheet {
  readonly incidents = input.required<readonly Incident[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INCIDENT_SEVERITY_OPTIONS = INCIDENT_SEVERITY_OPTIONS;
  protected readonly INCIDENT_AREA_OPTIONS = INCIDENT_AREA_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
