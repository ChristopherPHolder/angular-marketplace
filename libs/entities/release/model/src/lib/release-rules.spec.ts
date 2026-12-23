import type { Release } from './release';
import {
  canReleaseBecome,
  isReleaseOpen,
  nextReleaseStatuses,
  releaseProblem,
} from './release-rules';

const release: Release = {
  id: 'demo:1',
  status: 'planned',
  name: 'Checkout 4.2',
  kind: 'app',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  plannedAt: '2026-03-09T12:00:00Z',
  changes: 1,
  rolledOut: 0,
};
const create = (changes: Partial<Release> = {}): Release => ({
  ...release,
  ...changes,
});

describe('the rules of a release', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextReleaseStatuses(one)).toEqual(['rolling', 'cancelled']);
    expect(canReleaseBecome(one, 'rolling')).toBe(true);
    expect(canReleaseBecome(one, 'live')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isReleaseOpen(create({ status: 'planned' }))).toBe(true);
    expect(isReleaseOpen(create({ status: 'cancelled' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(releaseProblem(create({ status: 'live', rolledOut: 50 }))).toBe(
      'Roll it out to everybody first',
    );
    expect(
      releaseProblem(create({ status: 'live', rolledOut: 100 })),
    ).toBeUndefined();
  });
});
