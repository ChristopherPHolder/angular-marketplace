import { TestBed } from '@angular/core/testing';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BankTransactionRepository } from '@marketplace/entities/bank-transaction/data-access';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import { provideReconciliationFakes } from './provide-reconciliation-fakes';

describe(provideReconciliationFakes, () => {
  it('starts with a few bank movements', async () => {
    TestBed.configureTestingModule({
      providers: [provideReconciliationFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReconciliationStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReconciliationFakes({
          bankTransactions: [bankTransactionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(BankTransactionRepositoryFake).getBankTransactions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideReconciliationFakes()],
    });
    TestBed.inject(BankTransactionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BankTransactionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
