import {
  ABUSE_REPORT_KIND,
  AbuseReport,
  AbuseReportPriority,
  AbuseReportReason,
  AbuseReportSubject,
} from '@marketplace/entities/abuse-report/model';
import { groupBy } from '@marketplace/toolkit/collections';

/**
 * Everything people said about one thing. Ten reports about the same listing
 * are one decision, not ten.
 */
export interface ReportCase {
  /** The oldest report. Its address, its notes and its history are those of the case. */
  readonly first: AbuseReport;
  /** The newest first. */
  readonly reports: readonly AbuseReport[];
  readonly subject: AbuseReportSubject;
  /** What it is about, by its name if it has one. */
  readonly name: string;
  readonly reasons: readonly CountedReason[];
  readonly priority: AbuseReportPriority;
  /** Different people. One who reports ten times is still one. */
  readonly people: number;
  readonly handledById?: string;
  readonly handledByName?: string;
  readonly isOpen: boolean;
}

export interface CountedReason {
  readonly reason: AbuseReportReason;
  readonly count: number;
}

const PRIORITIES: readonly AbuseReportPriority[] = ['high', 'normal', 'low'];
/** So many people can't all be wrong. */
const MANY_PEOPLE = 3;

/** What a report belongs to. One about a message stands for itself: every message is different. */
export function subjectKey({
  id,
  subject,
  listingId,
  reportedUserId,
}: Pick<
  AbuseReport,
  'id' | 'subject' | 'listingId' | 'reportedUserId'
>): string {
  if (subject === 'listing' && listingId) return `listing ${listingId}`;
  if (subject === 'person' && reportedUserId) return `person ${reportedUserId}`;
  return `report ${id}`;
}

/** The most urgent case first, and among equals the one that has waited longest. */
export function toReportCases(
  reports: readonly AbuseReport[],
): readonly ReportCase[] {
  return [...groupBy(reports, subjectKey).values()]
    .map(toCase)
    .toSorted(
      (a, b) =>
        PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority) ||
        b.people - a.people ||
        a.first.reportedAt.localeCompare(b.first.reportedAt),
    );
}

function toCase(all: readonly AbuseReport[]): ReportCase {
  const reports = all.toSorted((a, b) =>
    b.reportedAt.localeCompare(a.reportedAt),
  );
  const open = reports.filter(ABUSE_REPORT_KIND.isOpen);
  // What is over doesn't make what is new more urgent.
  const counted = open.length ? open : reports;
  const first = reports[reports.length - 1];
  const handled = counted.find(({ handledById }) => handledById);
  const people = new Set(counted.map(({ reportedById }) => reportedById)).size;
  return {
    first,
    reports,
    subject: first.subject,
    name: first.listingName ?? first.reportedUserName ?? first.subjectText,
    reasons: countReasons(counted),
    priority:
      people >= MANY_PEOPLE
        ? 'high'
        : (PRIORITIES.find((priority) =>
            counted.some((report) => report.priority === priority),
          ) ?? 'normal'),
    people,
    handledById: handled?.handledById,
    handledByName: handled?.handledByName,
    isOpen: open.length > 0,
  };
}

function countReasons(
  reports: readonly AbuseReport[],
): readonly CountedReason[] {
  return [...groupBy(reports, ({ reason }) => reason)]
    .map(([reason, all]) => ({ reason, count: all.length }))
    .toSorted((a, b) => b.count - a.count);
}
