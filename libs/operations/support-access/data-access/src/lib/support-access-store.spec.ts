import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideCaseRepositoryFake } from '@marketplace/entities/case/testing';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { SupportAccessStore } from './support-access-store';

describe(SupportAccessStore, () => {
  it('writes down why support opened an account', async () => {
    const { store, api } = createStore();

    await store.openAccount(
      userMother.build({ id: 'demo:7' }),
      'A parcel got lost',
    );

    expect(api.writes).toMatchObject([
      { body: { about: 'demo:7', answers: { reason: 'A parcel got lost' } } },
    ]);
    expect(
      TestBed.inject(Notifications).about('support-access.started')(),
    ).toBeDefined();
  });

  it('sends what somebody filled in, and says so', async () => {
    const { store, api } = createStore();

    await store.send(
      'request-access-to-an-account',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'operations/support-access/request-access-to-an-account',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'support-access.requested' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideUserRepositoryFake(),
        provideCaseRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SupportAccessStore),
      api: TestBed.inject(ApiClientFake),
      userFake: TestBed.inject(UserRepositoryFake),
    };
  }
});
