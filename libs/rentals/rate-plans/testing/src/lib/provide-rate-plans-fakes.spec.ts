import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RateCardRepository } from '@marketplace/entities/rate-card/data-access';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import { provideRatePlansFakes } from './provide-rate-plans-fakes';

describe(provideRatePlansFakes, () => {
  it('starts with a few rate cards', async () => {
    TestBed.configureTestingModule({
      providers: [provideRatePlansFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RatePlansStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRatePlansFakes({
          rateCards: [rateCardMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RateCardRepositoryFake).getRateCards()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRatePlansFakes()] });
    TestBed.inject(RateCardRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RateCardRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
