import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideApprovalRuleRepositoryFake } from '@marketplace/entities/approval-rule/testing';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { DelegationsStore } from './delegations-store';

describe(DelegationsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, userFake } = createStore();
    userFake.setUsers(userMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(userMother.build({ status: 'active' }))).toContainEqual({
      value: 'blocked',
      label: 'Block',
      isFinal: true,
    });
    expect(store.steps(userMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, userFake } = createStore();
    const user = userMother.build({ status: 'active' });
    userFake.setUsers([user]);

    await expect(store.move(user, 'blocked')).resolves.toMatchObject({
      status: 'blocked',
    });

    expect(userFake.getUsers()).toMatchObject([{ status: 'blocked' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'hand-over-approvals',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'organization/delegations/hand-over-approvals',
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
        provideUserRepositoryFake(),
        provideApprovalRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DelegationsStore),
      api: TestBed.inject(ApiClientFake),
      userFake: TestBed.inject(UserRepositoryFake),
    };
  }
});
