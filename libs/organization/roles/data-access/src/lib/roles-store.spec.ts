import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  RoleRepositoryFake,
  provideRoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { RolesStore } from './roles-store';

describe(RolesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, roleFake } = createStore();
    roleFake.setRoles(roleMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, roleFake } = createStore();
    roleFake.setRoles(roleMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'assign-a-role-in-bulk',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'organization/roles/assign-a-role-in-bulk',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRoleRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RolesStore),
      api: TestBed.inject(ApiClientFake),
      roleFake: TestBed.inject(RoleRepositoryFake),
    };
  }
});
