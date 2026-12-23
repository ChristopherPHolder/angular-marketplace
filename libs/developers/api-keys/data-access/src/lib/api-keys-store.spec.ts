import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
  provideApiKeyRepositoryFake,
} from '@marketplace/entities/api-key/testing';
import { ApiKeysStore } from './api-keys-store';

describe(ApiKeysStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiKeyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ApiKeysStore),
      apiKeyFake: TestBed.inject(ApiKeyRepositoryFake),
    };
  }
});
