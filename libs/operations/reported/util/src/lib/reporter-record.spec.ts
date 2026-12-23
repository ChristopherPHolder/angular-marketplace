import { reporterRecords } from './reporter-record';

describe(reporterRecords, () => {
  const record = reporterRecords([
    ...Array.from({ length: 4 }, () => said('ada', 'action-taken')),
    said('ada', 'dismissed'),
    said('ada', 'open'),
    ...Array.from({ length: 3 }, () => said('ben', 'dismissed')),
    said('cleo', 'dismissed'),
  ]);

  it('counts what was decided', () => {
    expect(record('ada')).toEqual({
      right: 4,
      wrong: 1,
      trust: 'often-right',
    });
    expect(record('ben').trust).toBe('often-wrong');
  });

  it('does not judge people it hardly knows', () => {
    expect(record('cleo').trust).toBe('unknown');
    expect(record('dora')).toEqual({ right: 0, wrong: 0, trust: 'unknown' });
  });

  function said(
    reportedById: string,
    status: 'open' | 'action-taken' | 'dismissed',
  ) {
    return { reportedById, status };
  }
});
