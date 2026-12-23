import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
  provideBankTransactionRepositoryFake,
} from '@marketplace/entities/bank-transaction/testing';
import { provideInvoiceRepositoryFake } from '@marketplace/entities/invoice/testing';
import { provideLedgerAccountRepositoryFake } from '@marketplace/entities/ledger-account/testing';
import { provideLedgerEntryRepositoryFake } from '@marketplace/entities/ledger-entry/testing';
import { BankMatchingStore } from './bank-matching-store';

describe(BankMatchingStore, () => {
  it('lists again after something was removed', async () => {
    const { store, bankTransactionFake } = createStore();
    bankTransactionFake.setBankTransactions(bankTransactionMother.list(3));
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
      store.steps(bankTransactionMother.build({ status: 'new' })),
    ).toContainEqual({ value: 'ignored', label: 'Ignore' });
  });

  it('takes a step', async () => {
    const { store, bankTransactionFake } = createStore();
    const bankTransaction = bankTransactionMother.build({ status: 'new' });
    bankTransactionFake.setBankTransactions([bankTransaction]);

    await expect(store.move(bankTransaction, 'ignored')).resolves.toMatchObject(
      { status: 'ignored' },
    );

    expect(bankTransactionFake.getBankTransactions()).toMatchObject([
      { status: 'ignored' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('match-a-payment', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'finance/bank-matching/match-a-payment',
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
        provideBankTransactionRepositoryFake(),
        provideInvoiceRepositoryFake(),
        provideLedgerEntryRepositoryFake(),
        provideLedgerAccountRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BankMatchingStore),
      api: TestBed.inject(ApiClientFake),
      bankTransactionFake: TestBed.inject(BankTransactionRepositoryFake),
    };
  }
});
