import { computed } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Permissions } from '@marketplace/core/permissions/util';
import { PermissionsFake, providePermissionsFake } from './permissions-fake';

describe(PermissionsFake, () => {
  it('allows only what the test says', () => {
    const { permissions } = createPermissions();

    expect(permissions.can('order.refund')).toBe(true);
    expect(permissions.can('listing.publish')).toBe(false);
  });

  it('is reactive, like the real one', () => {
    const { permissions, fake } = createPermissions();
    const canRefund = computed(() => permissions.can('order.refund'));
    expect(canRefund()).toBe(true);

    fake.allowOnly('listing.publish');

    expect(canRefund()).toBe(false);
  });

  function createPermissions() {
    TestBed.configureTestingModule({
      providers: [providePermissionsFake('order.refund')],
    });
    return {
      permissions: TestBed.inject(Permissions),
      fake: TestBed.inject(PermissionsFake),
    };
  }
});
