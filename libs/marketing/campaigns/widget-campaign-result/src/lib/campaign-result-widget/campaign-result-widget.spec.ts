import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import {
  CampaignsSeed,
  provideCampaignsFakes,
} from '@marketplace/marketing/campaigns/testing';
import { CampaignResultWidget } from '../campaign-result-widget/campaign-result-widget';

describe(CampaignResultWidget, () => {
  it('names the groups and what they come to', async () => {
    mountCampaignResult();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountCampaignResult({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountCampaignResult({
      seed: { marketingCampaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No campaign ran');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCampaignResult({ seed: { marketingCampaigns: [] } });

    const words = await screen.findByText('No campaign ran');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCampaignResult({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCampaignResult({
    seed = { marketingCampaigns: marketingCampaignMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CampaignsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCampaignsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(MarketingCampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CampaignResultWidget);
    return repository;
  }
});
