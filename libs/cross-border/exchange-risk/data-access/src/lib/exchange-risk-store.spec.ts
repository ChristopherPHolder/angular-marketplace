import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
  provideBankTransactionRepositoryFake,
} from '@marketplace/entities/bank-transaction/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { ExchangeRiskStore } from './exchange-risk-store';

describe(ExchangeRiskStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, bankTransactionFake } = createStore();
    bankTransactionFake.setBankTransactions(bankTransactionMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.bankTransactions(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.bankTransactions(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBankTransactionRepositoryFake(),
        provideMetricRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ExchangeRiskStore),
      bankTransactionFake: TestBed.inject(BankTransactionRepositoryFake),
    };
  }
});
