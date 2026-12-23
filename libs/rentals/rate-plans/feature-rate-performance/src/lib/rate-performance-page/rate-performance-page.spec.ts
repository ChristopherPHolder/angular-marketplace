import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import {
  RatePlansSeed,
  provideRatePlansFakes,
} from '@marketplace/rentals/rate-plans/testing';
import { RatePerformancePage } from '../rate-performance-page/rate-performance-page';

describe(RatePerformancePage, () => {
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
      (await screen.findByRole('link', { name: /Rental rates/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rentals/rate-plans');
  });

  function openPage(seed: RatePlansSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRatePlansFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RateCardRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RatePerformancePage);
    return fake;
  }
});
