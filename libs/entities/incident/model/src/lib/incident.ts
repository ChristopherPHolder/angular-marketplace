import type {
  IncidentArea,
  IncidentSeverity,
  IncidentStatus,
} from './incident-options';

/** One incident, whichever source it comes from. */
export interface Incident {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: IncidentStatus;
  readonly title: string;
  readonly severity: IncidentSeverity;
  readonly area: IncidentArea;
  readonly reporterId: string;
  readonly reporterName: string;
  readonly assigneeId?: string;
  readonly assigneeName?: string;
  readonly startedAt: string;
  readonly resolvedAt?: string;
  readonly summary?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type IncidentDraft = Omit<
  Incident,
  'id' | 'reporterName' | 'assigneeName' | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: IncidentStatus;
};
