import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { VerificationStore } from './verification-store';

describe(VerificationStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, userFake } = createStore();
    userFake.setUsers(userMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('loads again when it hears something', async () => {
    const { store, userFake } = createStore();
    userFake.setUsers(userMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    userFake.setUsers(userMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'identity.approved',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('sends what somebody filled in, and says so', async () => {
    const { store, api } = createStore();

    await store.send('identity-check', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'account/verification/identity-check',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'identity.submitted' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(VerificationStore),
      api: TestBed.inject(ApiClientFake),
      userFake: TestBed.inject(UserRepositoryFake),
    };
  }
});
