import {
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  INCIDENT_STATUSES,
  Incident,
  incidentTitle,
} from '@marketplace/entities/incident/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load incidents, and what is worth knowing about each. */
export const incidentData = recordData<Incident>({
  loader: IncidentLoader,
  repository: IncidentRepository,
  label: 'Incident',
  failed: 'We couldn’t load the incidents',
  titleOf: incidentTitle,
  sort: '-startedAt',
  statuses: INCIDENT_STATUSES,
  choices: {
    status: INCIDENT_STATUSES,
    severity: INCIDENT_SEVERITY_OPTIONS,
    area: INCIDENT_AREA_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'severity', label: 'How bad', kind: 'choice' },
    { name: 'startedAt', label: 'Started', kind: 'date' },
  ],
});
