import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';

import { IncidentLabel } from '../incident-label/incident-label';
import { IncidentTitlePipe } from '../incident-title-pipe';

/** One incident on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-incident-print-sheet',
  imports: [DatePipe, IncidentLabel, IncidentTitlePipe, TextPipe],
  templateUrl: './incident-print-sheet.html',
  styleUrl: './incident-print-sheet.scss',
})
export class IncidentPrintSheet {
  readonly incident = input.required<Incident>();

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
