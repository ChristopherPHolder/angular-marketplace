import type { Venue } from './venue';
import {
  canVenueBecome,
  isVenueOpen,
  nextVenueStatuses,
  venueProblem,
} from './venue-rules';

const venue: Venue = {
  id: 'demo:1',
  status: 'draft',
  name: 'Tidewater Hall',
  kind: 'theatre',
  city: 'Eastmere',
  plan: {
    width: 12,
    depth: 10,
    parts: [
      {
        id: 'A',
        name: 'Stalls',
        kind: 'rows',
        at: { x: 6, y: 5 },
        rows: [
          { name: '1', seats: 6 },
          { name: '2', seats: 8 },
        ],
      },
      {
        id: 'S',
        name: 'Standing',
        kind: 'standing',
        at: { x: 6, y: 9 },
        outline: [
          { x: -4, y: -1 },
          { x: 4, y: -1 },
          { x: 4, y: 1 },
          { x: -4, y: 1 },
        ],
        capacity: 40,
      },
    ],
    landmarks: [
      {
        id: 'stage',
        kind: 'stage',
        at: { x: 6, y: 2 },
        outline: [
          { x: -3, y: -1 },
          { x: 3, y: -1 },
          { x: 3, y: 1 },
          { x: -3, y: 1 },
        ],
      },
    ],
  },
  rooms: ['Main hall'],
  access: ['Step-free entrance'],
  capacity: 60,
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Venue> = {}): Venue => ({
  ...venue,
  ...changes,
});

describe('the rules of a hall', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextVenueStatuses(one)).toEqual(['open']);
    expect(canVenueBecome(one, 'open')).toBe(true);
    expect(canVenueBecome(one, 'closed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isVenueOpen(create({ status: 'draft' }))).toBe(true);
    expect(isVenueOpen(create({ status: 'open' }))).toBe(false);
  });

  it('only opens when every place has a name of its own', () => {
    const { plan } = create();
    const [part] = plan.parts;

    expect(venueProblem(create({ status: 'open' }))).toBeUndefined();
    expect(venueProblem({ status: 'open', plan: { ...plan, parts: [] } })).toBe(
      'There is nowhere to sit or stand yet',
    );
    expect(
      venueProblem({ status: 'open', plan: { ...plan, parts: [part, part] } }),
    ).toBe('Two places have the same name');
    expect(
      venueProblem({ status: 'draft', plan: { ...plan, parts: [part, part] } }),
    ).toBeUndefined();
  });
});
