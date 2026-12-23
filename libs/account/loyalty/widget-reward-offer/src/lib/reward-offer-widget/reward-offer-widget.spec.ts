import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideLoyaltyFakes } from '@marketplace/account/loyalty/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { RewardOfferOptions } from '../reward-offer-options';
import { RewardOfferWidget } from './reward-offer-widget';

describe(RewardOfferWidget, () => {
  it('shows what comes next', async () => {
    mountWidget();

    expect(
      await screen.findByText('600 more points and it’s yours'),
    ).toBeTruthy();
    expect(
      screen
        .getByRole('progressbar', { name: 'A tenth off' })
        .getAttribute('aria-valuetext'),
    ).toBe('300 of 900');
  });

  it('shows the one a market chose, and that it can be taken', async () => {
    mountWidget({ reward: 'mug' });

    const link = await screen.findByRole('link', { name: 'Take it' });

    expect(link.getAttribute('href')).toBe('/wheels/account/loyalty/rewards');
    expect(screen.getByRole('progressbar', { name: 'A mug' })).toBeTruthy();
  });

  function mountWidget(options: Partial<RewardOfferOptions> = {}) {
    TestBed.configureTestingModule({
      providers: [provideLoyaltyFakes(), provideWidget({ options })],
    });
    TestBed.createComponent(RewardOfferWidget);
  }
});
