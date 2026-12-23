import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BankTransactionRepository } from '@marketplace/entities/bank-transaction/data-access';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import { CurrencyConversionStore } from '@marketplace/treasury/currency-conversion/data-access';
import { provideCurrencyConversionFakes } from './provide-currency-conversion-fakes';

describe(provideCurrencyConversionFakes, () => {
  it('starts with a few bank movements', async () => {
    TestBed.configureTestingModule({
      providers: [provideCurrencyConversionFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CurrencyConversionStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCurrencyConversionFakes({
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
      providers: [provideCurrencyConversionFakes()],
    });
    TestBed.inject(BankTransactionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BankTransactionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
