import { readReport } from './read-report';
import { reportWords, selectReports } from './select-reports';
import type { Report } from './report';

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

describe(readReport, () => {
  it('reads what we send, and nothing else', () => {
    expect(readReport({ ...report, surprise: true })).toEqual(report);
  });

  it('refuses it without title', () => {
    expect(readReport({ ...report, title: undefined })).toBeUndefined();
    expect(readReport({ ...report, status: 'made-up' })).toBeUndefined();
    expect(readReport('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readReport({ ...report, summary: Symbol() })).toEqual(report);
  });
});

describe(selectReports, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...report, id: `demo:${id}` }));
    const all = [report, ...others];

    expect(reportWords(report)).toContain('Sales by week');
    expect(
      selectReports(all, { text: 'sales', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectReports(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectReports(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
