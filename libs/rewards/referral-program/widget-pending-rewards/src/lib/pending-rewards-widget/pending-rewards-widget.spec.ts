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
  ReferralProgramSeed,
  provideReferralProgramFakes,
} from '@marketplace/rewards/referral-program/testing';
import { PendingRewardsWidget } from '../pending-rewards-widget/pending-rewards-widget';

describe(PendingRewardsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPendingRewards({ options: { count: 2 } });

    await screen.findAllByText(campaignMother.list(1)[0].name);
    expect(screen.queryByText(campaignMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountPendingRewards({ label: 'In a tab' });

    await screen.findAllByText(campaignMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Rewards not yet paid' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPendingRewards({
      seed: { campaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every reward is paid');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPendingRewards({ seed: { campaigns: [] } });

    const words = await screen.findByText('Every reward is paid');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPendingRewards({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPendingRewards();

    expect(
      (await screen.findAllByText(campaignMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPendingRewards({
    seed = {
      campaigns: campaignMother.list(4, {
        status: 'review',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReferralProgramSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReferralProgramFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PendingRewardsWidget);
    return repository;
  }
});
