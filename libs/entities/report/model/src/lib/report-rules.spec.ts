import type { Report } from './report';
import {
  canReportBecome,
  isReportOpen,
  nextReportStatuses,
  reportProblem,
} from './report-rules';

const report: Report = {
  id: 'demo:1',
  status: 'draft',
  title: 'Sales by week',
  topic: 'sales',
  schedule: 'once',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  rows: 0,
};
const create = (changes: Partial<Report> = {}): Report => ({
  ...report,
  ...changes,
});

describe('the rules of a report', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextReportStatuses(one)).toEqual(['published', 'archived']);
    expect(canReportBecome(one, 'published')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isReportOpen(create({ status: 'draft' }))).toBe(true);
    expect(isReportOpen(create({ status: 'archived' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(reportProblem(create({ status: 'published' }))).toBe(
      'Say what it shows first',
    );
    expect(
      reportProblem(create({ status: 'published', summary: 'Sales' })),
    ).toBeUndefined();
  });
});
