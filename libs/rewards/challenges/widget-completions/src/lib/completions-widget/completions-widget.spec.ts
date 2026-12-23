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
import { CompletionsWidget } from '../completions-widget/completions-widget';

describe(CompletionsWidget, () => {
  it('adds up what counts', async () => {
    mountCompletions();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountCompletions({
      seed: { campaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No challenges yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCompletions({ seed: { campaigns: [] } });

    const words = await screen.findByText('No challenges yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCompletions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCompletions({
    seed = { campaigns: campaignMother.list(4, { status: 'ended' }) },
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
    TestBed.createComponent(CompletionsWidget);
    return repository;
  }
});
