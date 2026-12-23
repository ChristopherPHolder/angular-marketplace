import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { BankTransactionRepository } from '@marketplace/entities/bank-transaction/data-access';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import { provideExchangeRiskFakes } from './provide-exchange-risk-fakes';

describe(provideExchangeRiskFakes, () => {
  it('starts with a few bank movements', async () => {
    TestBed.configureTestingModule({
      providers: [provideExchangeRiskFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ExchangeRiskStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideExchangeRiskFakes({
          bankTransactions: [bankTransactionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(BankTransactionRepositoryFake).getBankTransactions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideExchangeRiskFakes()] });
    TestBed.inject(BankTransactionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BankTransactionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
