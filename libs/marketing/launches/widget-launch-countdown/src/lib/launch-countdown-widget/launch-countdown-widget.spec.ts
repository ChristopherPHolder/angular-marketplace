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
  LaunchesSeed,
  provideLaunchesFakes,
} from '@marketplace/marketing/launches/testing';
import { LaunchCountdownWidget } from '../launch-countdown-widget/launch-countdown-widget';

describe(LaunchCountdownWidget, () => {
  it('counts down to the next one', async () => {
    mountLaunchCountdown();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountLaunchCountdown({
      seed: { marketingCampaigns: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No launch is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountLaunchCountdown({
      seed: { marketingCampaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No launch is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLaunchCountdown({ seed: { marketingCampaigns: [] } });

    const words = await screen.findByText('No launch is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLaunchCountdown({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLaunchCountdown({
    seed = {
      marketingCampaigns: [
        marketingCampaignMother.build({
          id: 'demo:1',
          status: 'scheduled',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LaunchesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLaunchesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(MarketingCampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LaunchCountdownWidget);
    return repository;
  }
});
