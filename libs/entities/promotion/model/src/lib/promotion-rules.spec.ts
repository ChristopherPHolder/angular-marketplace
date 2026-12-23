import type { Promotion } from './promotion';
import {
  canPromotionBecome,
  canUsePromotion,
  currentPromotion,
  isPromotionOpen,
  nextPromotionStatuses,
  savingsWith,
} from './promotion-rules';

const promotion: Promotion = {
  id: 'demo:1',
  status: 'draft',
  name: 'Welcome present',
  kind: 'percentage',
  used: 0,
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Promotion> = {}): Promotion => ({
  ...promotion,
  ...changes,
});

describe('the rules of a promotion', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextPromotionStatuses(one)).toEqual(['planned', 'active']);
    expect(canPromotionBecome(one, 'planned')).toBe(true);
    expect(canPromotionBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPromotionOpen(create({ status: 'draft' }))).toBe(true);
    expect(isPromotionOpen(create({ status: 'ended' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });
  const now = new Date('2026-03-09T12:00:00Z');
  const running = {
    status: 'active' as const,
    startsAt: '2026-03-01T00:00:00Z',
    endsAt: '2026-03-31T00:00:00Z',
  };

  it('has conditions', () => {
    const promotion = create({
      ...running,
      minimum: euros(50),
      limit: 10,
      used: 9,
    });

    expect(canUsePromotion(promotion, euros(50), now)).toBe(true);
    expect(canUsePromotion(promotion, euros(49), now)).toBe(false);
    expect(canUsePromotion({ ...promotion, used: 10 }, euros(50), now)).toBe(
      false,
    );
    expect(
      canUsePromotion(promotion, euros(50), new Date('2026-04-09T12:00:00Z')),
    ).toBe(false);
  });

  it('starts by itself when it is planned, and ends by itself', () => {
    const at = (day: string, status: Promotion['status']) =>
      currentPromotion(create({ ...running, status }), new Date(day)).status;

    expect(at('2026-02-20', 'planned')).toBe('planned');
    expect(at('2026-03-09', 'planned')).toBe('active');
    expect(at('2026-03-09', 'paused')).toBe('paused');
    expect(at('2026-04-09', 'paused')).toBe('ended');
    expect(at('2026-04-09', 'draft')).toBe('draft');
  });

  it('never takes off more than there is', () => {
    expect(savingsWith(create({ percentage: 25 }), euros(80))).toEqual(
      euros(20),
    );
    expect(savingsWith(create({ amount: euros(30) }), euros(12))).toEqual(
      euros(12),
    );
  });
});
