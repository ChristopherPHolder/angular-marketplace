import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { provideLedgerAccountRepositoryFake } from '@marketplace/entities/ledger-account/testing';
import { provideLedgerEntryRepositoryFake } from '@marketplace/entities/ledger-entry/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { TaxReturnsStore } from './tax-returns-store';

describe(TaxReturnsStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(documentMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'final', label: 'Make final' });
    expect(store.steps(documentMother.build({ status: 'archived' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, documentFake } = createStore();
    const document = documentMother.build({ status: 'draft' });
    documentFake.setDocuments([document]);

    await expect(store.move(document, 'final')).resolves.toMatchObject({
      status: 'final',
    });

    expect(documentFake.getDocuments()).toMatchObject([{ status: 'final' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDocumentRepositoryFake(),
        provideMetricRepositoryFake(),
        provideLedgerEntryRepositoryFake(),
        provideLedgerAccountRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TaxReturnsStore),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
