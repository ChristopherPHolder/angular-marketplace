import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { QuoteRepository } from '@marketplace/entities/quote/data-access';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { EstimatesStore } from '@marketplace/repairs/estimates/data-access';
import { provideEstimatesFakes } from './provide-estimates-fakes';

describe(provideEstimatesFakes, () => {
  it('starts with a few quotes', async () => {
    TestBed.configureTestingModule({
      providers: [provideEstimatesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EstimatesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEstimatesFakes({
          quotes: [quoteMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(QuoteRepositoryFake).getQuotes()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEstimatesFakes()] });
    TestBed.inject(QuoteRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(QuoteRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
