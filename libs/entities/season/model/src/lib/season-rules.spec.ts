import type { Season } from './season';
import { seasonProblem, seasonsLeft } from './season-rules';

const season: Season = {
  id: 'demo:1',
  status: 'draft',
  name: 'Friday concerts',
  venueId: 'demo:1',
  venueName: 'Somebody',
  eventIds: ['demo:1'],
  discount: 10,
  sold: 4,
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Season> = {}): Season => ({
  ...season,
  ...changes,
});

describe('the rules of a season ticket', () => {
  it('needs more than one event', () => {
    const season = create({
      status: 'on-sale',
      startsAt: '2026-03-01T12:00:00Z',
      endsAt: '2026-04-01T12:00:00Z',
    });

    expect(seasonProblem({ ...season, eventIds: ['demo:1'] })).toBe(
      'A season has two events or more',
    );
    expect(
      seasonProblem({ ...season, eventIds: ['demo:1', 'demo:2'] }),
    ).toBeUndefined();
  });

  it('knows how many are left, if there is a limit', () => {
    expect(seasonsLeft({ atMost: 10, sold: 12 })).toBe(0);
    expect(seasonsLeft({ sold: 12 })).toBeUndefined();
  });
});
