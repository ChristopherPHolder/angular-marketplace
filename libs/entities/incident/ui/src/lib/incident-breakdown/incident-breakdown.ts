import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  INCIDENT_STATUSES,
  Incident,
} from '@marketplace/entities/incident/model';

/** How many incidents there are of each kind. */
@Component({
  selector: 'entity-incident-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './incident-breakdown.html',
  styleUrl: './incident-breakdown.scss',
})
export class IncidentBreakdown {
  readonly incidents = input.required<readonly Incident[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'severity' | 'area'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? INCIDENT_STATUSES
        : by === 'severity'
          ? INCIDENT_SEVERITY_OPTIONS
          : INCIDENT_AREA_OPTIONS;
    const all = this.incidents();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
