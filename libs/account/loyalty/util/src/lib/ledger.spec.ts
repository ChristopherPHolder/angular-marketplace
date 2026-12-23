import { PointsEntry, ledgerOf } from './ledger';

const NOW = new Date('2026-03-09T12:00:00Z');

const entry = (id: string, day: string, points: number): PointsEntry => ({
  id,
  at: `${day}T10:00:00.000Z`,
  points,
  what: id,
  kind: points < 0 ? 'reward' : 'order',
});

describe(ledgerOf, () => {
  it('starts with nothing', () => {
    expect(ledgerOf([], 12, NOW)).toEqual({ balance: 0, lines: [] });
  });

  it('knows what was there after every step, newest first', () => {
    const { balance, lines } = ledgerOf(
      [
        entry('reward', '2026-02-10', -30),
        entry('first', '2026-01-05', 100),
        entry('second', '2026-03-01', 20),
      ],
      12,
      NOW,
    );

    expect(balance).toBe(90);
    expect(lines.map(({ id, balance }) => [id, balance])).toEqual([
      ['second', 90],
      ['reward', 70],
      ['first', 100],
    ]);
  });

  it('uses the oldest points first, so fewer are lost', () => {
    const { expiring } = ledgerOf(
      [
        entry('old', '2025-04-01', 50),
        entry('new', '2026-02-01', 50),
        entry('reward', '2026-02-02', -50),
      ],
      12,
      NOW,
    );

    expect(expiring).toEqual({ points: 50, on: '2027-02-01T10:00:00.000Z' });
  });

  it('loses what nobody used in time', () => {
    const { balance, lines } = ledgerOf(
      [entry('old', '2025-01-31', 50), entry('new', '2026-02-01', 10)],
      13,
      NOW,
    );

    expect(balance).toBe(10);
    expect(lines[0]).toMatchObject({
      kind: 'expired',
      at: '2026-02-28T10:00:00.000Z',
      points: -50,
      balance: 10,
    });
  });

  it('can’t give away points that were gone before', () => {
    const { balance } = ledgerOf(
      [
        entry('old', '2024-01-01', 50),
        entry('new', '2025-06-01', 80),
        entry('reward', '2025-07-01', -60),
      ],
      12,
      NOW,
    );

    expect(balance).toBe(20);
  });
});
