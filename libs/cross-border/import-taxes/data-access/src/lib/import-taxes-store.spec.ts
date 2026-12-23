import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import { ImportTaxesStore } from './import-taxes-store';

describe(ImportTaxesStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, ledgerEntryFake } = createStore();
    ledgerEntryFake.setLedgerEntries(ledgerEntryMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.ledgerEntries(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.ledgerEntries(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLedgerEntryRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ImportTaxesStore),
      ledgerEntryFake: TestBed.inject(LedgerEntryRepositoryFake),
    };
  }
});
