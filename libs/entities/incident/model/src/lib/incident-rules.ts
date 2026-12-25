import type { Incident } from './incident';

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
