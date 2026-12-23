import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { InvestorsStore } from './investors-store';

describe(InvestorsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, documentFake } = createStore();
    documentFake.setDocuments(documentMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, documentFake } = createStore();
    documentFake.setDocuments(documentMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDocumentRepositoryFake(),
        provideMetricRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InvestorsStore),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
