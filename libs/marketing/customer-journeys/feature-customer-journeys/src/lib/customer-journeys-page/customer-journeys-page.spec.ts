import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { marketingCampaignTitle } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import {
  CustomerJourneysSeed,
  provideCustomerJourneysFakes,
} from '@marketplace/marketing/customer-journeys/testing';
import { CustomerJourneysPage } from '../customer-journeys-page/customer-journeys-page';

describe(CustomerJourneysPage, () => {
  it('shows what there is', async () => {
    const marketingCampaigns = marketingCampaignMother.list(3, {});
    await openPage({ marketingCampaigns });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Customer journeys',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (
        await screen.findAllByText(
          marketingCampaignTitle(marketingCampaigns[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      marketingCampaigns: [
        marketingCampaignMother.build({ id: 'demo:1', name: 'Lantern' }),
        marketingCampaignMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { marketingCampaigns: marketingCampaignMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const marketingCampaigns = marketingCampaignMother.list(1, {});
    await openPage({ marketingCampaigns }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(MarketingCampaignRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          marketingCampaignTitle(marketingCampaigns[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      marketingCampaigns: marketingCampaignMother.list(2, {
        status: 'scheduled',
      }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(MarketingCampaignRepositoryFake)
          .getMarketingCampaigns()
          .map(({ status }) => status),
      )
      .toEqual(['running', 'running']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = marketingCampaignMother.list(2);
    await openPage(
      {
        marketingCampaigns: [
          { ...first, status: 'draft' },
          { ...second, status: 'scheduled' },
        ],
      },
      '?status=scheduled',
    );

    expect(
      (await screen.findAllByText(marketingCampaignTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(marketingCampaignTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CustomerJourneysSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerJourneysFakes(seed),
        provideRouter(
          [{ path: 'page', component: CustomerJourneysPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(MarketingCampaignRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
