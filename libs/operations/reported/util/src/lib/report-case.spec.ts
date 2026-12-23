import type { AbuseReport } from '@marketplace/entities/abuse-report/model';
import { toReportCases } from './report-case';

const report = (changes: Partial<AbuseReport> = {}): AbuseReport => ({
  id: 'demo:1',
  status: 'open',
  subjectText: 'A listing with copied pictures',
  subject: 'listing',
  listingId: 'demo:7',
  listingName: 'Comet 3',
  reason: 'fraud',
  description: 'The same pictures are on three other listings.',
  reportedById: 'demo:1',
  reportedByName: 'Somebody',
  priority: 'low',
  reportedAt: '2026-03-09T12:00:00Z',
  ...changes,
});

describe(toReportCases, () => {
  it('makes one case of everything about the same listing', () => {
    const cases = toReportCases([
      report({ id: 'demo:1', reportedAt: '2026-03-08T12:00:00Z' }),
      report({ id: 'demo:2', reportedById: 'demo:2', reason: 'spam' }),
      report({ id: 'demo:3', reportedById: 'demo:2', reason: 'spam' }),
      report({ id: 'demo:4', listingId: 'demo:8', listingName: 'Lantern' }),
    ]);

    expect(cases.map(({ name, people }) => [name, people])).toEqual([
      ['Comet 3', 2],
      ['Lantern', 1],
    ]);
    expect(cases[0].first.id).toBe('demo:1');
    expect(cases[0].reasons).toEqual([
      { reason: 'spam', count: 2 },
      { reason: 'fraud', count: 1 },
    ]);
  });

  it('keeps messages apart, even from the same person', () => {
    const about = { subject: 'message', reportedUserId: 'demo:5' } as const;

    expect(
      toReportCases([
        report({ ...about, id: 'demo:1' }),
        report({ ...about, id: 'demo:2' }),
      ]),
    ).toHaveLength(2);
  });

  it('starts with what is urgent, and then with what waits longest', () => {
    const cases = toReportCases([
      report({ id: 'demo:1', listingId: 'demo:1' }),
      report({
        id: 'demo:2',
        listingId: 'demo:2',
        reportedAt: '2026-03-01T12:00:00Z',
      }),
      report({ id: 'demo:3', listingId: 'demo:3', priority: 'high' }),
    ]);

    expect(cases.map(({ first }) => first.id)).toEqual([
      'demo:3',
      'demo:2',
      'demo:1',
    ]);
  });

  it('is urgent when many people say it', () => {
    const [one] = toReportCases(
      ['demo:1', 'demo:2', 'demo:3'].map((reportedById, n) =>
        report({ id: `demo:${n}`, reportedById }),
      ),
    );

    expect(one.priority).toBe('high');
  });

  it('does not count what was decided before', () => {
    const [one] = toReportCases([
      report({ id: 'demo:1', status: 'dismissed', priority: 'high' }),
      report({ id: 'demo:2', handledByName: 'Dora', handledById: 'demo:3' }),
    ]);

    expect(one).toMatchObject({
      isOpen: true,
      priority: 'low',
      people: 1,
      handledByName: 'Dora',
    });
    expect(one.reports).toHaveLength(2);
  });
});
