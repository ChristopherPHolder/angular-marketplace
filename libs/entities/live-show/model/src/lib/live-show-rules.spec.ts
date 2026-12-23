import type { LiveShow } from './live-show';
import {
  canLiveShowBecome,
  isLiveShowOpen,
  isLiveShowSoon,
  liveShowProblem,
  nextLiveShowStatuses,
} from './live-show-rules';

const liveShow: LiveShow = {
  id: 'demo:1',
  status: 'scheduled',
  title: 'Lamps from the attic',
  userId: 'demo:1',
  userName: 'Somebody',
  startsAt: '2026-03-09T12:00:00Z',
  minutes: 15,
  listingIds: ['demo:1'],
  chat: false,
  viewers: 0,
};
const create = (changes: Partial<LiveShow> = {}): LiveShow => ({
  ...liveShow,
  ...changes,
});

describe('the rules of a live show', () => {
  it('goes from scheduled only where it may', () => {
    const one = create({ status: 'scheduled' });

    expect(nextLiveShowStatuses(one)).toEqual(['live', 'cancelled']);
    expect(canLiveShowBecome(one, 'live')).toBe(true);
    expect(canLiveShowBecome(one, 'ended')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isLiveShowOpen(create({ status: 'scheduled' }))).toBe(true);
    expect(isLiveShowOpen(create({ status: 'ended' }))).toBe(false);
  });

  it('is soon within a day', () => {
    const show = create({
      status: 'scheduled',
      startsAt: '2026-03-09T12:00:00Z',
    });

    expect(isLiveShowSoon(show, new Date('2026-03-09T00:00:00Z'))).toBe(true);
    expect(isLiveShowSoon(show, new Date('2026-03-07T00:00:00Z'))).toBe(false);
  });

  it('has an end', () => {
    expect(liveShowProblem(create({ minutes: 300 }))).toBe(
      'A show takes between a minute and four hours',
    );
  });
});
