import type { Incident } from './incident';
import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  INCIDENT_STATUSES,
} from './incident-options';
import { moment, object, oneOf, text } from './readers';

const read = object<Incident>(
  {
    id: text,
    status: oneOf(INCIDENT_STATUSES),
    title: text,
    severity: oneOf(INCIDENT_SEVERITY_OPTIONS),
    area: oneOf(INCIDENT_AREA_OPTIONS),
    reporterId: text,
    reporterName: text,
    startedAt: moment,
  },
  {
    assigneeId: text,
    assigneeName: text,
    resolvedAt: moment,
    summary: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readIncident(value: unknown): Incident | undefined {
  return read(value);
}
