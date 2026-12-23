import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import {
  ContestsSeed,
  provideContestsFakes,
} from '@marketplace/marketing/contests/testing';
import { RunningContestWidget } from '../running-contest-widget/running-contest-widget';

describe(RunningContestWidget, () => {
  it('counts down to the next one', async () => {
    mountRunningContest();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountRunningContest({
      seed: { marketingCampaigns: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No contest is running')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountRunningContest({
      seed: { marketingCampaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No contest is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRunningContest({ seed: { marketingCampaigns: [] } });

    const words = await screen.findByText('No contest is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRunningContest({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRunningContest({
    seed = {
      marketingCampaigns: [
        marketingCampaignMother.build({
          id: 'demo:1',
          status: 'running',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ContestsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideContestsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MarketingCampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RunningContestWidget);
    return repository;
  }
});
