import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import {
  ChallengesSeed,
  provideChallengesFakes,
} from '@marketplace/rewards/challenges/testing';
import { EndingSoonWidget } from '../ending-soon-widget/ending-soon-widget';

describe(EndingSoonWidget, () => {
  it('counts down to the next one', async () => {
    mountEndingSoon();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountEndingSoon({ seed: { campaigns: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No challenge is ending')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountEndingSoon({
      seed: { campaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No challenge is ending');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEndingSoon({ seed: { campaigns: [] } });

    const words = await screen.findByText('No challenge is ending');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEndingSoon({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountEndingSoon({
    seed = {
      campaigns: [
        campaignMother.build({
          id: 'demo:1',
          status: 'running',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ChallengesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideChallengesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(EndingSoonWidget);
    return repository;
  }
});
