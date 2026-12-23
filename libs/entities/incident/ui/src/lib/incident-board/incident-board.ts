import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  INCIDENT_STATUSES,
  Incident,
} from '@marketplace/entities/incident/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { IncidentTitlePipe } from '../incident-title-pipe';

/** Incidents in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-incident-board',
  imports: [DatePipe, IncidentTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './incident-board.html',
  styleUrl: './incident-board.scss',
})
export class IncidentBoard {
  readonly incidents = input.required<readonly Incident[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    INCIDENT_STATUSES.map((status) => {
      const all = this.incidents().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INCIDENT_SEVERITY_OPTIONS = INCIDENT_SEVERITY_OPTIONS;
  protected readonly INCIDENT_AREA_OPTIONS = INCIDENT_AREA_OPTIONS;
}
