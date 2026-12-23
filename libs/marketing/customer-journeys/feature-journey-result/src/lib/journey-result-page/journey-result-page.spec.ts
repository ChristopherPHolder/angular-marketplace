import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  MarketingCampaignStatus,
  marketingCampaignTitle,
} from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import { provideCustomerJourneysFakes } from '@marketplace/marketing/customer-journeys/testing';
import { JourneyResultPage } from '../journey-result-page/journey-result-page';

describe(JourneyResultPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(marketingCampaignTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect
      .poll(() => document.title)
      .toContain(marketingCampaignTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(marketingCampaignTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'scheduled' });

    await userEvent.click(await screen.findByRole('button', { name: 'Start' }));

    await expect
      .poll(() => fake.getMarketingCampaigns())
      .toMatchObject([{ status: 'running' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Starts')).length).toBeGreaterThan(0);
  });

  const ONE = marketingCampaignMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: MarketingCampaignStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerJourneysFakes({
          marketingCampaigns: [{ ...ONE, status }],
        }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(MarketingCampaignRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(JourneyResultPage);
    return fake;
  }
});
