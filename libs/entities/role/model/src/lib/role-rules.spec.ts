import type { Role } from './role';
import {
  canRoleBecome,
  isRoleOpen,
  nextRoleStatuses,
  roleProblem,
} from './role-rules';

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
const create = (changes: Partial<Role> = {}): Role => ({ ...role, ...changes });

describe('the rules of a role', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextRoleStatuses(one)).toEqual(['active']);
    expect(canRoleBecome(one, 'active')).toBe(true);
    expect(canRoleBecome(one, 'retired')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRoleOpen(create({ status: 'draft' }))).toBe(true);
    expect(isRoleOpen(create({ status: 'active' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(roleProblem(create({ status: 'active', permissions: [] }))).toBe(
      'A role has to allow something',
    );
    expect(roleProblem(create({ status: 'active' }))).toBeUndefined();
  });
});
