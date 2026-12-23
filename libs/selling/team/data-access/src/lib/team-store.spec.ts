import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { TeamStore } from './team-store';

const TEAM = 'markets/wheels/areas/selling/team';

describe(TeamStore, () => {
  it('loads the team again after somebody was asked to join', async () => {
    const { store, api } = createStore();
    const team = TestBed.runInInjectionContext(() => store.team());
    await expect.poll(() => team.value()?.members).toEqual([]);

    api.onGet(TEAM, { members: [{ id: 'team:1' }], roles: [] });
    await store.invite({
      name: 'Bo',
      email: 'bo@mail.invalid',
      roleId: 'sales',
    });

    await expect.poll(() => team.value()?.members.length).toBe(1);
  });

  it('knows a new role from one that changes', async () => {
    const { store, api } = createStore();
    const role = { name: 'Sales', permissions: ['selling.sales.view'] };

    await store.saveRole(undefined, role);
    await store.saveRole('team/7', role);

    expect(api.writes).toMatchObject([
      { method: 'POST', path: `${TEAM}/roles`, body: role },
      { method: 'PUT', path: `${TEAM}/roles/team%2F7`, body: role },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(TEAM, { members: [], roles: [] });
    return { store: TestBed.inject(TeamStore), api };
  }
});
