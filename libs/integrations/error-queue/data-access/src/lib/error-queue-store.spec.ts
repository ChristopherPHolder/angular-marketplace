import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { provideSyncRunRepositoryFake } from '@marketplace/entities/sync-run/testing';
import { ErrorQueueStore } from './error-queue-store';

describe(ErrorQueueStore, () => {
  it('lists again after something was removed', async () => {
    const { store, supportCaseFake } = createStore();
    supportCaseFake.setCases(caseMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(caseMother.build({ status: 'new' }))).toContainEqual({
      value: 'open',
      label: 'Open again',
    });
    expect(store.steps(caseMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, supportCaseFake } = createStore();
    const supportCase = caseMother.build({ status: 'new' });
    supportCaseFake.setCases([supportCase]);

    await expect(store.move(supportCase, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(supportCaseFake.getCases()).toMatchObject([{ status: 'open' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('repair-a-message', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/error-queue/repair-a-message',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/integrations/error-queue/set-retry-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-retry-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-retry-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCaseRepositoryFake(),
        provideSyncRunRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ErrorQueueStore),
      api: TestBed.inject(ApiClientFake),
      supportCaseFake: TestBed.inject(CaseRepositoryFake),
    };
  }
});
