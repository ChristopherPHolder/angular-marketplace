import { TestBed } from '@angular/core/testing';
import { Session } from '@marketplace/core/session/util';
import { Permissions } from './permissions';

describe(Permissions, () => {
  it('allows what the backend allowed', () => {
    const { permissions } = createPermissions(['listing.publish']);

    expect(permissions.can('listing.publish')).toBe(true);
  });

  it('refuses everything else', () => {
    const { permissions } = createPermissions(['listing.publish']);

    expect(permissions.can('order.refund')).toBe(false);
  });

  it('refuses visitors', () => {
    expect(TestBed.inject(Permissions).can('listing.publish')).toBe(false);
  });

  function createPermissions(permissions: readonly string[]) {
    TestBed.inject(Session).use({ id: '1', name: 'Ada', permissions });
    return { permissions: TestBed.inject(Permissions) };
  }
});
