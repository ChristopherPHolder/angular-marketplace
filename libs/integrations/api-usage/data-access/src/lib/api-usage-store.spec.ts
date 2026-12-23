import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideApiKeyRepositoryFake } from '@marketplace/entities/api-key/testing';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
  provideApiRequestRepositoryFake,
} from '@marketplace/entities/api-request/testing';
import { ApiUsageStore } from './api-usage-store';

describe(ApiUsageStore, () => {
  it('lists again after something was removed', async () => {
    const { store, apiRequestFake } = createStore();
    apiRequestFake.setApiRequests(apiRequestMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, apiRequestFake } = createStore();
    apiRequestFake.setApiRequests(apiRequestMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'set-a-quota-for-a-consumer',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/api-usage/set-a-quota-for-a-consumer',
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
        provideApiRequestRepositoryFake(),
        provideApiKeyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ApiUsageStore),
      api: TestBed.inject(ApiClientFake),
      apiRequestFake: TestBed.inject(ApiRequestRepositoryFake),
    };
  }
});
