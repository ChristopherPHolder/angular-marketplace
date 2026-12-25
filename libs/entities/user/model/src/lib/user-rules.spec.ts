import type { User } from './user';
import { firstNameOf, isUserOnline } from './user-rules';

const user: User = {
  id: 'demo:1',
  status: 'active',
  name: 'Ada Field',
  role: 'member',
  language: 'en',
  verified: false,
  joinedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<User> = {}): User => ({ ...user, ...changes });

describe('the rules of a person', () => {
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
