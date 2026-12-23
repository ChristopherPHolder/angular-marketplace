import { TestBed } from '@angular/core/testing';
import { RateCardRepository } from '@marketplace/entities/rate-card/data-access';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { provideRateCardsFakes } from './provide-rate-cards-fakes';

describe(provideRateCardsFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRateCardsFakes({
          rateCards: [rateCardMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RateCardRepositoryFake).getRateCards()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRateCardsFakes()] });
    TestBed.inject(RateCardRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RateCardRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
