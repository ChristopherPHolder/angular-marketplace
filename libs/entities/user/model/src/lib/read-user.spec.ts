import { readUser } from './read-user';
import { userWords, selectUsers } from './select-users';
import type { User } from './user';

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

describe(readUser, () => {
  it('reads what we send, and nothing else', () => {
    expect(readUser({ ...user, surprise: true })).toEqual(user);
  });

  it('refuses it without name', () => {
    expect(readUser({ ...user, name: undefined })).toBeUndefined();
    expect(readUser({ ...user, status: 'made-up' })).toBeUndefined();
    expect(readUser('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readUser({ ...user, phone: Symbol() })).toEqual(user);
  });
});

describe(selectUsers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...user, id: `demo:${id}` }));
    const all = [user, ...others];

    expect(userWords(user)).toContain('Ada Field');
    expect(
      selectUsers(all, { text: 'ada', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectUsers(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectUsers(all, { text: 'zebra crossing' }).total).toBe(0);
  });

  it('finds nobody by their email', () => {
    const one = { ...user, email: 'zebra-crossing' };

    expect(selectUsers([one], { text: 'zebra-crossing' }).total).toBe(0);
  });

  it('finds nobody by their phone', () => {
    const one = { ...user, phone: 'zebra-crossing' };

    expect(selectUsers([one], { text: 'zebra-crossing' }).total).toBe(0);
  });
});
