import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { SourcesStore } from './sources-store';

describe(SourcesStore, () => {
  it('says so when a source stopped answering', async () => {
    const { store, sourceConnectionFake } = createStore();
    const connection = sourceConnectionMother.build({ status: 'setup' });
    sourceConnectionFake.set([{ ...connection, status: 'failing' }]);

    await store.check(connection);

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'source.failed' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSourceConnectionRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SourcesStore),
      api: TestBed.inject(ApiClientFake),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
