import type {
  ReportSchedule,
  ReportStatus,
  ReportTopic,
} from './report-options';

/** One report, whichever source it comes from. */
export interface Report {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ReportStatus;
  readonly title: string;
  readonly topic: ReportTopic;
  readonly schedule: ReportSchedule;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly summary?: string;
  readonly rows: number;
  readonly lastRunAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ReportDraft = Omit<
  Report,
  'id' | 'ownerName' | 'rows' | 'lastRunAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ReportStatus;
};
