import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  INCIDENT_STATUSES,
  Incident,
  nextIncidentStatuses,
} from '@marketplace/entities/incident/model';

/** Every status one incident can have, where it is now and what may come next. */
@Component({
  selector: 'entity-incident-flow',
  imports: [TextPipe],
  templateUrl: './incident-flow.html',
  styleUrl: './incident-flow.scss',
})
export class IncidentFlow {
  readonly incident = input.required<Incident>();

  protected readonly looking = linkedSignal(() => this.incident().status);
  protected readonly steps = computed(() => {
    const next = nextIncidentStatuses(this.incident());
    return INCIDENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.incident().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextIncidentStatuses({
      ...this.incident(),
      status: this.looking(),
    });
    return INCIDENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
