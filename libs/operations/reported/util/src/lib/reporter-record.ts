import type { AbuseReport } from '@marketplace/entities/abuse-report/model';
import { groupBy } from '@marketplace/toolkit/collections';

/** How often somebody was right before. It helps to read what they say now. */
export interface ReporterRecord {
  readonly right: number;
  readonly wrong: number;
  readonly trust: 'often-right' | 'often-wrong' | 'unknown';
}

const NOTHING_KNOWN: ReporterRecord = { right: 0, wrong: 0, trust: 'unknown' };
/** With fewer, it could be chance. */
const ENOUGH = 3;
const MOSTLY = 0.7;

/** By the id of who reported. Only what was decided counts. */
export function reporterRecords(
  reports: readonly Pick<AbuseReport, 'reportedById' | 'status'>[],
): (personId: string) => ReporterRecord {
  const byPerson = groupBy(reports, ({ reportedById }) => reportedById);
  return (personId) => {
    const theirs = byPerson.get(personId) ?? [];
    const right = theirs.filter(({ status }) => status === 'action-taken');
    const wrong = theirs.filter(({ status }) => status === 'dismissed');
    const decided = right.length + wrong.length;
    if (!decided) return NOTHING_KNOWN;
    return {
      right: right.length,
      wrong: wrong.length,
      trust: trustIn(right.length / decided, decided),
    };
  };
}

function trustIn(share: number, decided: number): ReporterRecord['trust'] {
  if (decided < ENOUGH) return 'unknown';
  if (share >= MOSTLY) return 'often-right';
  return share <= 1 - MOSTLY ? 'often-wrong' : 'unknown';
}
