import type { Promotion } from '@marketplace/entities/promotion/model';
import { placeOnDays, runningOn } from './promotion-calendar';

const promotion = (
  id: string,
  from: string,
  to: string,
  status: Promotion['status'] = 'active',
): Promotion => ({
  id,
  status,
  name: id,
  kind: 'percentage',
  used: 0,
  startsAt: `${from}T00:00:00Z`,
  endsAt: `${to}T23:59:59Z`,
});

describe('promotions on a calendar', () => {
  it('shows each where it runs, and cuts what sticks out', () => {
    const placed = placeOnDays(
      [
        promotion('later', '2026-03-14', '2026-03-30', 'planned'),
        promotion('now', '2026-03-01', '2026-03-10'),
        promotion('next year', '2027-03-01', '2027-03-10', 'planned'),
        promotion('over', '2026-03-09', '2026-03-10', 'ended'),
      ],
      '2026-03-09',
      10,
    );

    expect(
      placed.map(({ promotion, ...place }) => ({ id: promotion.id, ...place })),
    ).toEqual([
      { id: 'now', start: 0, width: 20, isCut: { start: true, end: false } },
      { id: 'later', start: 50, width: 50, isCut: { start: false, end: true } },
    ]);
  });

  it('knows what else runs on these days', () => {
    const all = [
      promotion('one', '2026-03-01', '2026-03-10'),
      promotion('draft', '2026-03-01', '2026-03-10', 'draft'),
      promotion('two', '2026-03-10', '2026-03-12', 'planned'),
      promotion('three', '2026-04-10', '2026-04-12'),
    ];
    const days = { from: '2026-03-10', to: '2026-03-20' };

    expect(runningOn(days, all, 'one').map(({ id }) => id)).toEqual(['two']);
  });
});
