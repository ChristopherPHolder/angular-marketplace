import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { QuoteRepository } from '@marketplace/entities/quote/data-access';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { FinanceStore } from '@marketplace/services/finance/data-access';
import { provideFinanceFakes } from './provide-finance-fakes';

describe(provideFinanceFakes, () => {
  it('starts with a few quotes', async () => {
    TestBed.configureTestingModule({
      providers: [provideFinanceFakes(), provideApiClientFake()],
    });

    const loan = TestBed.runInInjectionContext(() =>
      TestBed.inject(FinanceStore).loan(() => 'demo:5'),
    );

    await expect.poll(() => loan.value()?.id).toBe('demo:5');
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFinanceFakes({ quotes: [quoteMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(QuoteRepositoryFake).getQuotes()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFinanceFakes()] });
    TestBed.inject(QuoteRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(QuoteRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
