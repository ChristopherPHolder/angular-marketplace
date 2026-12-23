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
import { SandboxStore } from './sandbox-store';

describe(SandboxStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, apiKeyFake } = createStore();
    apiKeyFake.setApiKeys(apiKeyMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('test-data', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'developers/sandbox/test-data',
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
      ],
    });
    return {
      store: TestBed.inject(SandboxStore),
      api: TestBed.inject(ApiClientFake),
      apiKeyFake: TestBed.inject(ApiKeyRepositoryFake),
    };
  }
});
