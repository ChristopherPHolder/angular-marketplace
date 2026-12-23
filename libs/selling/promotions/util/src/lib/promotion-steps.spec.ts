import type { Promotion } from '@marketplace/entities/promotion/model';
import { promotionSteps, statusFrom } from './promotion-steps';

const now = new Date('2026-03-09T12:00:00Z');
const steps = (
  status: Promotion['status'],
  startsAt = '2026-03-01',
  endsAt = '2026-04-01',
) =>
  promotionSteps(
    {
      id: 'demo:1',
      name: 'Spring clearance',
      kind: 'percentage',
      used: 0,
      status,
      startsAt,
      endsAt,
    },
    now,
  ).map(({ label }) => label);

describe(promotionSteps, () => {
  it('waits for the first day, or starts now', () => {
    expect(steps('draft', '2026-03-20')).toEqual([
      'Plan the promotion',
      'Start now',
    ]);
    expect(steps('draft')).toEqual(['Start now']);
    expect(steps('planned', '2026-03-20')).toEqual([
      'Start now',
      'Cancel the promotion',
    ]);
  });

  it('can’t start what would be over', () => {
    expect(steps('draft', '2026-02-01', '2026-03-01')).toEqual([]);
    expect(steps('ended')).toEqual([]);
  });

  it('pauses and goes on', () => {
    expect(steps('active')).toEqual(['Pause', 'End it']);
    expect(steps('paused')).toEqual(['Continue', 'End it']);
  });
});

describe(statusFrom, () => {
  it('runs from its first day on', () => {
    expect(statusFrom('2026-03-09', now)).toBe('active');
    expect(statusFrom('2026-03-10', now)).toBe('planned');
  });
});
