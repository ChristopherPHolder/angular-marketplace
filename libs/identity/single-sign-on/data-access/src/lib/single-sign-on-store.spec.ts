import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { SingleSignOnStore } from './single-sign-on-store';

describe(SingleSignOnStore, () => {
  it('lists again after something was removed', async () => {
    const { store, sourceConnectionFake } = createStore();
    sourceConnectionFake.setSourceConnections(sourceConnectionMother.list(3));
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
      store.steps(sourceConnectionMother.build({ status: 'setup' })),
    ).toContainEqual({ value: 'connected', label: 'Connect' });
  });

  it('takes a step', async () => {
    const { store, sourceConnectionFake } = createStore();
    const sourceConnection = sourceConnectionMother.build({ status: 'setup' });
    sourceConnectionFake.setSourceConnections([sourceConnection]);

    await expect(
      store.move(sourceConnection, 'connected'),
    ).resolves.toMatchObject({ status: 'connected' });

    expect(sourceConnectionFake.getSourceConnections()).toMatchObject([
      { status: 'connected' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'add-an-identity-provider',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'identity/single-sign-on/add-an-identity-provider',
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
        provideSourceConnectionRepositoryFake(),
        provideCompanyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SingleSignOnStore),
      api: TestBed.inject(ApiClientFake),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
