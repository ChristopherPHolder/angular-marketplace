import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SchedulesSeed,
  provideSchedulesFakes,
} from '@marketplace/commissions/schedules/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { UpcomingChangeWidget } from '../upcoming-change-widget/upcoming-change-widget';

describe(UpcomingChangeWidget, () => {
  it('counts down to the next one', async () => {
    mountUpcomingChange();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountUpcomingChange({
      seed: { rateCards: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No change is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountUpcomingChange({
      seed: { rateCards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No change is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUpcomingChange({ seed: { rateCards: [] } });

    const words = await screen.findByText('No change is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUpcomingChange({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountUpcomingChange({
    seed = {
      rateCards: [
        rateCardMother.build({
          id: 'demo:1',
          status: 'draft',
          validFrom: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SchedulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSchedulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RateCardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UpcomingChangeWidget);
    return repository;
  }
});
