import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
  provideApiKeyRepositoryFake,
} from '@marketplace/entities/api-key/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ServiceAccountsStore } from './service-accounts-store';

describe(ServiceAccountsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, apiKeyFake } = createStore();
    apiKeyFake.setApiKeys(apiKeyMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(apiKeyMother.build({ status: 'active' })),
    ).toContainEqual({ value: 'revoked', label: 'Revoke' });
    expect(store.steps(apiKeyMother.build({ status: 'revoked' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, apiKeyFake } = createStore();
    const apiKey = apiKeyMother.build({ status: 'active' });
    apiKeyFake.setApiKeys([apiKey]);

    await expect(store.move(apiKey, 'revoked')).resolves.toMatchObject({
      status: 'revoked',
    });

    expect(apiKeyFake.getApiKeys()).toMatchObject([{ status: 'revoked' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('rotate-a-secret', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'identity/service-accounts/rotate-a-secret',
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
        provideApiKeyRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ServiceAccountsStore),
      api: TestBed.inject(ApiClientFake),
      apiKeyFake: TestBed.inject(ApiKeyRepositoryFake),
    };
  }
});
