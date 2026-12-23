import { readRole } from './read-role';
import { roleWords, selectRoles } from './select-roles';
import type { Role } from './role';

const role: Role = {
  id: 'demo:1',
  status: 'draft',
  name: 'Counter staff',
  permissions: ['selling.orders.view'],
  memberIds: ['demo:1'],
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  sensitive: false,
};

describe(readRole, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRole({ ...role, surprise: true })).toEqual(role);
  });

  it('refuses it without name', () => {
    expect(readRole({ ...role, name: undefined })).toBeUndefined();
    expect(readRole({ ...role, status: 'made-up' })).toBeUndefined();
    expect(readRole('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readRole({ ...role, description: Symbol() })).toEqual(role);
  });
});

describe(selectRoles, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...role, id: `demo:${id}` }));
    const all = [role, ...others];

    expect(roleWords(role)).toContain('Counter staff');
    expect(
      selectRoles(all, { text: 'counter', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRoles(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRoles(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
