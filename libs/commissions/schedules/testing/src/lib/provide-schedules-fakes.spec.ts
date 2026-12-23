import { TestBed } from '@angular/core/testing';
import { SchedulesStore } from '@marketplace/commissions/schedules/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RateCardRepository } from '@marketplace/entities/rate-card/data-access';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { provideSchedulesFakes } from './provide-schedules-fakes';

describe(provideSchedulesFakes, () => {
  it('starts with a few rate cards', async () => {
    TestBed.configureTestingModule({
      providers: [provideSchedulesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SchedulesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSchedulesFakes({
          rateCards: [rateCardMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RateCardRepositoryFake).getRateCards()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSchedulesFakes()] });
    TestBed.inject(RateCardRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RateCardRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
