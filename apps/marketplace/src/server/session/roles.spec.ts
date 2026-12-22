import { ENTITY_RULES } from '../data/entity-rules';
import { planPermissions } from '../testing/visitors';
import { membershipIn, permissionsOf } from './roles';

describe('permissionsOf', () => {
  it('gives a seller their own areas, and nothing of ours', () => {
    const permissions = permissionsOf({ role: 'seller' });

    expect(permissions).toContain('selling.sales.view');
    expect(permissions).toContain('selling.sales.manage');
    expect(permissions).not.toContain('operations.people.view');
  });

  it('gives a buyer none', () => {
    expect(permissionsOf({ role: 'buyer' })).toEqual([]);
  });
});

describe('membershipIn', () => {
  const memberships = {
    ben: { role: 'seller', markets: ['sneakers'] },
    pia: { role: 'platform' },
  } as const;

  it('counts only in the markets it is for', () => {
    expect(membershipIn(memberships, 'ben', 'sneakers').role).toBe('seller');
    expect(membershipIn(memberships, 'ben', 'homes').role).toBe('buyer');
    expect(membershipIn(memberships, 'ben', undefined).role).toBe('buyer');
    expect(membershipIn(memberships, 'pia', 'homes').role).toBe('platform');
  });

  it('makes a stranger a buyer', () => {
    expect(membershipIn(memberships, 'eve', 'sneakers').role).toBe('buyer');
  });
});

describe('ENTITY_RULES', () => {
  it('asks only for permissions the plan has', () => {
    const asked = Object.values(ENTITY_RULES).flatMap(
      ({ read, create, staff }) => [read, create, staff].flat(),
    );
    const unknown = asked.filter(
      (one) => one.includes('.') && !planPermissions.has(one),
    );

    expect(unknown).toEqual([]);
  });
});
