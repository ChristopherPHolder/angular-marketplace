import { TestBed } from '@angular/core/testing';
import { Condition } from '@marketplace/core/configuration/util';
import { Experiments } from '@marketplace/core/experiments/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { Conditions } from './conditions';

describe(Conditions, () => {
  it('shows everybody what has no condition', () => {
    expect(holds(undefined)).toBe(true);
    expect(holds({})).toBe(true);
  });

  it('follows whether somebody is signed in', () => {
    expect(holds({ signedIn: true })).toBe(false);
    expect(holds({ signedIn: false })).toBe(true);

    signIn({});
    expect(holds({ signedIn: true })).toBe(true);

    TestBed.inject(Session).use(undefined);
    expect(holds({ signedIn: true })).toBe(false);
  });

  it('knows companies, what somebody may do, and groups of people', () => {
    signIn({
      organization: 'Corner Shop',
      permissions: ['order.refund'],
      audiences: ['regulars'],
    });

    expect(holds({ company: true, permission: 'order.refund' })).toBe(true);
    expect(holds({ permission: 'market.edit' })).toBe(false);
    expect(holds({ audiences: ['regulars', 'press'] })).toBe(true);
    expect(holds({ audiences: ['press'] })).toBe(false);
  });

  it('wants all of it to be true', () => {
    signIn({});

    expect(holds({ signedIn: true, company: true })).toBe(false);
  });

  it('shows every version of an experiment to its own half of the visitors', () => {
    const seen = (group: 'a' | 'b') =>
      holds({ experiment: { name: 'calm-start', group } });
    const groups = Array.from({ length: 40 }, (_, index) => {
      TestBed.inject(Experiments).useVisitor(`visitor-${index}`);
      expect(seen('a')).toBe(!seen('b'));
      return seen('a');
    });
    expect(new Set(groups).size).toBe(2);

    TestBed.inject(Experiments).useVisitor(undefined);
    expect(seen('a')).toBe(true);
  });

  it('is for some kinds of listing only once the kind is known', () => {
    const when = { listingTypes: ['ticket'] };

    expect(holds(when)).toBe(false);
    expect(holds(when, 'sneaker')).toBe(false);
    expect(holds(when, 'ticket')).toBe(true);
  });

  it('appears and leaves at its moment, also on a page that stays open', () => {
    vi.useFakeTimers({ now: Date.parse('2026-11-27T06:58:30Z') });
    onTestFinished(() => void vi.useRealTimers());
    const when = {
      from: '2026-11-27T08:00:00+01:00',
      until: '2026-11-27T07:02:00Z',
    };
    expect(holds(when)).toBe(false);
    TestBed.tick();

    vi.advanceTimersByTime(2 * 60_000);
    expect(holds(when)).toBe(true);

    vi.advanceTimersByTime(3 * 60_000);
    expect(holds(when)).toBe(false);
  });

  it('can be drawn as somebody else sees it, on another day', () => {
    signIn({ permissions: ['market.edit'], audiences: ['press'] });
    const conditions = TestBed.inject(Conditions);

    conditions.lookAs({ who: 'visitor' });
    expect(holds({ signedIn: false })).toBe(true);

    conditions.lookAs({ who: 'company', audiences: ['regulars'] });
    expect(holds({ company: true, audiences: ['regulars'] })).toBe(true);
    expect(holds({ permission: 'market.edit' })).toBe(false);

    conditions.lookAs({ at: '2099-01-01T12:00:00Z' });
    expect(holds({ from: '2099-01-01T00:00:00Z' })).toBe(true);
    expect(holds({ permission: 'market.edit' })).toBe(true);

    conditions.lookAs({});
    expect(holds({ from: '2099-01-01T00:00:00Z' })).toBe(false);
    expect(holds({ audiences: ['press'] })).toBe(true);
  });

  const signIn = (about: Partial<SessionUser>) =>
    TestBed.inject(Session).use({
      id: 'user-1',
      name: 'Ada',
      permissions: [],
      ...about,
    });
  const holds = (when: Condition | undefined, listingType?: string) =>
    TestBed.inject(Conditions).hold(when, listingType);
});
