import type { AbuseReport } from './abuse-report';
import {
  canAbuseReportBecome,
  isAbuseReportOpen,
  mostUrgentReports,
  nextAbuseReportStatuses,
} from './abuse-report-rules';

const abuseReport: AbuseReport = {
  id: 'demo:1',
  status: 'open',
  subjectText: 'A listing with copied pictures',
  subject: 'listing',
  reason: 'fraud',
  description: 'The same pictures are on three other listings.',
  reportedById: 'demo:1',
  reportedByName: 'Somebody',
  priority: 'low',
  reportedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<AbuseReport> = {}): AbuseReport => ({
  ...abuseReport,
  ...changes,
});

describe('the rules of a report', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextAbuseReportStatuses(one)).toEqual([
      'investigating',
      'dismissed',
    ]);
    expect(canAbuseReportBecome(one, 'investigating')).toBe(true);
    expect(canAbuseReportBecome(one, 'action-taken')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isAbuseReportOpen(create({ status: 'open' }))).toBe(true);
    expect(isAbuseReportOpen(create({ status: 'action-taken' }))).toBe(false);
  });

  it('makes a queue of what is open', () => {
    const reports = [
      create({ id: 'demo:1', priority: 'low' }),
      create({
        id: 'demo:2',
        priority: 'high',
        reportedAt: '2026-03-09T12:00:00Z',
      }),
      create({
        id: 'demo:3',
        priority: 'high',
        reportedAt: '2026-03-08T12:00:00Z',
      }),
      create({ id: 'demo:4', priority: 'high', status: 'dismissed' }),
    ];

    expect(mostUrgentReports(reports).map(({ id }) => id)).toEqual([
      'demo:3',
      'demo:2',
      'demo:1',
    ]);
  });
});
