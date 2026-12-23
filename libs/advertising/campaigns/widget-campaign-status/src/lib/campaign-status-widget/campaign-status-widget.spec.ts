import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CampaignsSeed,
  provideCampaignsFakes,
} from '@marketplace/advertising/campaigns/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { CampaignStatusWidget } from '../campaign-status-widget/campaign-status-widget';

const campaign = campaignMother.build({ id: 'demo:1', status: 'running' });

describe(CampaignStatusWidget, () => {
  it('says how far it is', async () => {
    mountCampaignStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Running');
  });

  it('says what happens next', async () => {
    mountCampaignStatus();

    expect(await screen.findByText('People see it now.')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountCampaignStatus({
      seed: { campaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You have no campaign yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCampaignStatus({ seed: { campaigns: [] } });

    const words = await screen.findByText('You have no campaign yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCampaignStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCampaignStatus();

    expect(
      (await screen.findAllByText(campaignTitle(campaign))).length,
    ).toBeGreaterThan(0);
  });

  function mountCampaignStatus({
    seed = { campaigns: [campaign] },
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
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CampaignStatusWidget);
    return repository;
  }
});
