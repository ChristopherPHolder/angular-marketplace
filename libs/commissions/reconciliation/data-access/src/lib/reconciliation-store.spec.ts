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
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { ReconciliationStore } from './reconciliation-store';

describe(ReconciliationStore, () => {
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
    ).toContainEqual({ value: 'matched', label: 'Mark as matched' });
  });

  it('takes a step', async () => {
    const { store, bankTransactionFake } = createStore();
    const bankTransaction = bankTransactionMother.build({ status: 'new' });
    bankTransactionFake.setBankTransactions([bankTransaction]);

    await expect(store.move(bankTransaction, 'matched')).resolves.toMatchObject(
      { status: 'matched' },
    );

    expect(bankTransactionFake.getBankTransactions()).toMatchObject([
      { status: 'matched' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('match-by-hand', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'commissions/reconciliation/match-by-hand',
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
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReconciliationStore),
      api: TestBed.inject(ApiClientFake),
      bankTransactionFake: TestBed.inject(BankTransactionRepositoryFake),
    };
  }
});
