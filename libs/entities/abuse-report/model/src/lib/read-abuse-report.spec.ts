import { readAbuseReport } from './read-abuse-report';
import { abuseReportWords, selectAbuseReports } from './select-abuse-reports';
import type { AbuseReport } from './abuse-report';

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

describe(readAbuseReport, () => {
  it('reads what we send, and nothing else', () => {
    expect(readAbuseReport({ ...abuseReport, surprise: true })).toEqual(
      abuseReport,
    );
  });

  it('refuses it without subjectText', () => {
    expect(
      readAbuseReport({ ...abuseReport, subjectText: undefined }),
    ).toBeUndefined();
    expect(
      readAbuseReport({ ...abuseReport, status: 'made-up' }),
    ).toBeUndefined();
    expect(readAbuseReport('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readAbuseReport({ ...abuseReport, decision: Symbol() })).toEqual(
      abuseReport,
    );
  });
});

describe(selectAbuseReports, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...abuseReport,
      id: `demo:${id}`,
    }));
    const all = [abuseReport, ...others];

    expect(abuseReportWords(abuseReport)).toContain(
      'A listing with copied pictures',
    );
    expect(
      selectAbuseReports(all, { text: 'a', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectAbuseReports(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectAbuseReports(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
