import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { TimelinesStore } from './timelines-store';

describe(TimelinesStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideUserRepositoryFake(),
        provideOrderRepositoryFake(),
        provideConversationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TimelinesStore),
      userFake: TestBed.inject(UserRepositoryFake),
    };
  }
});
