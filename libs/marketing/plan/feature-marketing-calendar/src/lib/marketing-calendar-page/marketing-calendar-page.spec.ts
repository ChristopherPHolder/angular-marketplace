import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { marketingCampaignTitle } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import {
  PlanSeed,
  providePlanFakes,
} from '@marketplace/marketing/plan/testing';
import { MarketingCalendarPage } from '../marketing-calendar-page/marketing-calendar-page';

describe(MarketingCalendarPage, () => {
  it('shows the newest', async () => {
    openPage({
      marketingCampaigns: [marketingCampaignMother.build({ id: 'demo:3' })],
    });

    expect(
      (
        await screen.findAllByText(
          marketingCampaignTitle(
            marketingCampaignMother.build({ id: 'demo:3' }),
          ),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      marketingCampaigns: marketingCampaignMother.list(3, { status: 'draft' }),
    });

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
    openPage({ marketingCampaigns: [] });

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
      (
        await screen.findAllByText(
          marketingCampaignTitle(marketingCampaignMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Marketing budget/ })
      ).getAttribute('href'),
    ).toBe('/wheels/marketing/plan/marketing-budget');
  });

  function openPage(seed: PlanSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [providePlanFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(MarketingCampaignRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(MarketingCalendarPage);
    return fake;
  }
});
