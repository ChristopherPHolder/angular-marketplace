import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SchedulesSeed,
  provideSchedulesFakes,
} from '@marketplace/commissions/schedules/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { RateCoveragePage } from '../rate-coverage-page/rate-coverage-page';

describe(RateCoveragePage, () => {
  it('shows the newest', async () => {
    openPage({ rateCards: [rateCardMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          rateCardTitle(rateCardMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ rateCards: rateCardMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ rateCards: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rateCardTitle(rateCardMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Commission schedules/ })
      ).getAttribute('href'),
    ).toBe('/wheels/commissions/schedules');
  });

  function openPage(seed: SchedulesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSchedulesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RateCardRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RateCoveragePage);
    return fake;
  }
});
