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
  BirthdaysSeed,
  provideBirthdaysFakes,
} from '@marketplace/rewards/birthdays/testing';
import { RedeemedWidget } from '../redeemed-widget/redeemed-widget';

describe(RedeemedWidget, () => {
  it('adds up what counts', async () => {
    mountRedeemed();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountRedeemed({ seed: { campaigns: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No offers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRedeemed({ seed: { campaigns: [] } });

    const words = await screen.findByText('No offers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRedeemed({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRedeemed({
    seed = { campaigns: campaignMother.list(4, { status: 'running' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BirthdaysSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBirthdaysFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RedeemedWidget);
    return repository;
  }
});
