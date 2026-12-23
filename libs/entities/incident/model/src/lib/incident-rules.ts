import type { Incident } from './incident';
import type { IncidentStatus } from './incident-options';

/** What to call one, in a list or a page title. */
export function incidentTitle(incident: Incident): string {
  return incident.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<IncidentStatus, readonly IncidentStatus[]>> = {
  open: ['working', 'resolved'],
  working: ['resolved', 'open'],
  resolved: ['open'],
};

const OPEN: readonly IncidentStatus[] = ['open', 'working'];

export function nextIncidentStatuses({
  status,
}: Pick<Incident, 'status'>): readonly IncidentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canIncidentBecome(
  { status }: Pick<Incident, 'status'>,
  next: IncidentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isIncidentOpen({ status }: Pick<Incident, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function incidentProblem({
  severity,
  status,
  assigneeId,
}: Pick<Incident, 'severity' | 'status' | 'assigneeId'>): string | undefined {
  return severity === 'critical' && status === 'working' && !assigneeId
    ? 'Say who takes care of it'
    : undefined;
}
