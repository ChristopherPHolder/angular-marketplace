import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  INCIDENT_STATUSES,
  Incident,
  incidentOption,
} from '@marketplace/entities/incident/model';

/** Where it stands, in a word and a color: open, being worked on, solved. */
@Component({
  selector: 'entity-incident-label',
  imports: [Badge, TextPipe],
  templateUrl: './incident-label.html',
  styleUrl: './incident-label.scss',
})
export class IncidentLabel {
  readonly incident = input.required<Incident>();

  protected readonly status = computed(() =>
    incidentOption(INCIDENT_STATUSES, this.incident().status),
  );
}
