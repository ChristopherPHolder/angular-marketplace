import type { Segment } from './segment';
import {
  canSegmentBecome,
  isInSegment,
  isSegmentOpen,
  nextSegmentStatuses,
  segmentGrowth,
  segmentProblem,
} from './segment-rules';

const segment: Segment = {
  id: 'demo:1',
  status: 'draft',
  name: 'Regulars',
  match: 'all',
  conditions: [{ fact: 'orders', compare: 'at-least', value: '3' }],
  size: 0,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Segment> = {}): Segment => ({
  ...segment,
  ...changes,
});

describe('the rules of a segment', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextSegmentStatuses(one)).toEqual(['active', 'archived']);
    expect(canSegmentBecome(one, 'active')).toBe(true);
    expect(canSegmentBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSegmentOpen(create({ status: 'draft' }))).toBe(true);
    expect(isSegmentOpen(create({ status: 'archived' }))).toBe(false);
  });

  const regular = {
    orders: 6,
    spent: 900,
    daysSinceOrder: 12,
    city: 'Eastmere',
    role: 'member',
  };
  const often = { fact: 'orders', compare: 'at-least', value: '5' };
  const elsewhere = { fact: 'city', compare: 'is-not', value: 'eastmere' };

  it('finds who meets the conditions', () => {
    expect(isInSegment({ match: 'all', conditions: [often] }, regular)).toBe(
      true,
    );
    expect(
      isInSegment({ match: 'all', conditions: [often, elsewhere] }, regular),
    ).toBe(false);
    expect(
      isInSegment({ match: 'any', conditions: [often, elsewhere] }, regular),
    ).toBe(true);
    expect(
      isInSegment(
        {
          match: 'all',
          conditions: [{ fact: 'spent', compare: 'at-most', value: '900' }],
        },
        regular,
      ),
    ).toBe(true);
  });

  it('holds nobody without a condition, or when we don’t know', () => {
    const quiet = { fact: 'daysSinceOrder', compare: 'at-least', value: '90' };

    expect(isInSegment({ match: 'all', conditions: [] }, regular)).toBe(false);
    expect(
      isInSegment(
        { match: 'all', conditions: [quiet] },
        { ...regular, daysSinceOrder: undefined },
      ),
    ).toBe(false);
  });

  it('only asks what can be answered', () => {
    expect(segmentProblem({ status: 'draft', conditions: [] })).toBeUndefined();
    expect(segmentProblem({ status: 'active', conditions: [] })).toBe(
      'Say who belongs to it first',
    );
    expect(
      segmentProblem({
        status: 'draft',
        conditions: [{ ...often, fact: 'shoe size' }],
      }),
    ).toBe('One of the conditions makes no sense');
    expect(
      segmentProblem({
        status: 'draft',
        conditions: [{ ...often, compare: 'is' }],
      }),
    ).toBe('One of the conditions makes no sense');
    expect(
      segmentProblem({
        status: 'draft',
        conditions: [{ ...often, value: 'many' }],
      }),
    ).toBe('One of the conditions has no value');
    expect(
      segmentProblem({ status: 'active', conditions: [often, elsewhere] }),
    ).toBeUndefined();
  });

  it('grows and shrinks', () => {
    expect(segmentGrowth(create({ size: 12, sizeBefore: 15 }))).toBe(-3);
    expect(segmentGrowth(create({ size: 12, sizeBefore: undefined }))).toBe(0);
  });
});
