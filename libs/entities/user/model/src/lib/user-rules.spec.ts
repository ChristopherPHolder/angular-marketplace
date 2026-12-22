import type { User } from './user';
import {
  canUserBecome,
  firstNameOf,
  isUserOnline,
  isUserOpen,
  nextUserStatuses,
} from './user-rules';

const user: User = {
  id: 'demo:1',
  status: 'active',
  name: 'Ada Field',
  email: 'ada@mail.invalid',
  role: 'member',
  language: 'en',
  verified: false,
  purchases: 0,
  joinedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<User> = {}): User => ({ ...user, ...changes });

describe('the rules of a person', () => {
  it('goes from active only where it may', () => {
    const one = create({ status: 'active' });

    expect(nextUserStatuses(one)).toEqual(['blocked', 'closed']);
    expect(canUserBecome(one, 'blocked')).toBe(true);
    expect(canUserBecome(one, 'invited')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isUserOpen(create({ status: 'active' }))).toBe(true);
    expect(isUserOpen(create({ status: 'closed' }))).toBe(false);
  });

  it('counts somebody as online for five minutes', () => {
    const user = create({ lastSeenAt: '2026-03-09T12:00:00Z' });

    expect(isUserOnline(user, new Date('2026-03-09T12:04:00Z'))).toBe(true);
    expect(isUserOnline(user, new Date('2026-03-09T12:06:00Z'))).toBe(false);
    expect(isUserOnline(create())).toBe(false);
  });

  it('greets by first name', () => {
    expect(firstNameOf(create({ name: ' Ada Mae Field' }))).toBe('Ada');
  });
});
