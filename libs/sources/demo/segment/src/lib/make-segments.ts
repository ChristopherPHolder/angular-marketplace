import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Segment } from '@marketplace/entities/segment/model';
import {
  type SegmentFacts,
  isInSegment,
} from '@marketplace/entities/segment/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type SegmentRecord = Omit<Segment, 'ownerName' | 'size'>;

type Condition = readonly [fact: string, compare: string, value: string];
const SEGMENTS: readonly (readonly [
  name: string,
  description: string,
  status: Segment['status'],
  match: Segment['match'],
  ...conditions: Condition[],
])[] = [
  [
    'Regulars',
    'People who hear about new things first.',
    'active',
    'all',
    ['orders', 'at-least', '3'],
  ],
  [
    'Gone quiet',
    'A small reason to come back.',
    'active',
    'all',
    ['orders', 'at-least', '1'],
    ['daysSinceOrder', 'at-least', '60'],
  ],
  [
    'Bought once',
    'How was it? Do you need anything else?',
    'active',
    'all',
    ['orders', 'at-least', '1'],
    ['orders', 'at-most', '1'],
  ],
  [
    'Big spenders',
    'They get a call instead of a letter.',
    'active',
    'all',
    ['spent', 'at-least', '1000'],
  ],
  [
    'Never ordered',
    'They have an account and nothing else yet.',
    'active',
    'all',
    ['orders', 'at-most', '0'],
    ['role', 'is', 'member'],
  ],
  [
    'People who sell too',
    'They know us from both sides.',
    'paused',
    'all',
    ['role', 'is', 'seller'],
    ['orders', 'at-least', '1'],
  ],
  [
    'Just been here',
    'Leave them alone for a while.',
    'active',
    'all',
    ['daysSinceOrder', 'at-most', '14'],
  ],
  [
    'Often or a lot',
    'Either is good.',
    'draft',
    'any',
    ['orders', 'at-least', '4'],
    ['spent', 'at-least', '2000'],
  ],
  [
    'Spring visitors',
    'From last year’s open day.',
    'archived',
    'any',
    ['orders', 'at-least', '2'],
  ],
  ['Something new', 'Not decided yet.', 'draft', 'all'],
];

/** What the made-up world knows about everybody in it. */
const factsOf = (demo: DemoStart): readonly SegmentFacts[] =>
  demo.world.people.map(({ id, city, role }) => {
    const orders = demo.world.orders.filter(
      ({ buyerId, status }) => buyerId === id && status !== 'cancelled',
    );
    const last = orders
      .map(({ placedAt }) => placedAt)
      .sort()
      .at(-1);
    return {
      orders: orders.length,
      spent: orders.reduce((sum, { total }) => sum + total.amount, 0),
      daysSinceOrder: last
        ? Math.floor((Date.parse(demo.at(0)) - Date.parse(last)) / 86_400_000)
        : undefined,
      city: city.name,
      role,
    };
  });

/** How many people belong to it today. */
export const sizeOf = (
  demo: DemoStart,
  segment: Pick<Segment, 'match' | 'conditions'>,
): number =>
  factsOf(demo).filter((facts) => isInSegment(segment, facts)).length;

/** Segments on the first day, the same ones every time the server starts. */
export function makeSegments(
  demo: DemoStart,
  chance: Chance,
): readonly SegmentRecord[] {
  return SEGMENTS.map(
    ([name, description, status, match, ...conditions], index) => {
      const asked = conditions.map(([fact, compare, value]) => ({
        fact,
        compare,
        value,
      }));
      const size = sizeOf(demo, { match, conditions: asked });
      return {
        id: `demo:${index + 1}`,
        name,
        description,
        status,
        match,
        conditions: asked,
        size,
        sizeBefore: Math.max(0, size + chance.between(-4, 3)),
        ownerId: demo.world.company.employees[index % 3].id,
        updatedAt: demo.at(-chance.between(1, 90)),
      };
    },
  );
}
