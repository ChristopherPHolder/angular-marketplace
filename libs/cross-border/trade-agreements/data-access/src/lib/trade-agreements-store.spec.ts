import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { TradeAgreementsStore } from './trade-agreements-store';

describe(TradeAgreementsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, documentFake } = createStore();
    documentFake.setDocuments(documentMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.documents(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.documents(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDocumentRepositoryFake(),
        provideSupplierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TradeAgreementsStore),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
