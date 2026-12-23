import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { VerificationQueueStore } from './verification-queue-store';

describe(VerificationQueueStore, () => {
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

  it('tells others once it is active', async () => {
    const { store, userFake } = createStore();
    const user = userMother.build({ status: 'invited' });
    userFake.setUsers([user]);

    await store.move(user, 'active');

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'identity.approved' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, userFake } = createStore();
    userFake.setUsers(userMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    userFake.setUsers(userMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'identity.submitted',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(VerificationQueueStore),
      userFake: TestBed.inject(UserRepositoryFake),
    };
  }
});
