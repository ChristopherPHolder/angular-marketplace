import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  LoyaltySeed,
  provideLoyaltyFakes,
} from '@marketplace/account/loyalty/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { PointsBalanceOptions } from '../points-balance-options';
import { PointsBalanceWidget } from './points-balance-widget';

describe(PointsBalanceWidget, () => {
  it('leads to what points can buy', async () => {
    mountWidget();

    const link = await screen.findByRole('link', { name: '300 points' });

    expect(link.getAttribute('href')).toBe('/wheels/account/loyalty/rewards');
    expect(screen.getByRole('progressbar')).toBeTruthy();
  });

  it('is only a line where there is little room', async () => {
    mountWidget({ look: 'line' });

    await screen.findByRole('link', { name: '300 points' });

    expect(screen.queryByRole('progressbar')).toBeNull();
  });

  it('asks nothing for a visitor', () => {
    const { element, api } = mountWidget({}, { isSignedIn: false });

    expect(element.textContent?.trim()).toBe('');
    expect(api.reads).toEqual([]);
  });

  function mountWidget(
    options: Partial<PointsBalanceOptions> = {},
    seed?: LoyaltySeed,
  ) {
    TestBed.configureTestingModule({
      providers: [provideLoyaltyFakes(seed), provideWidget({ options })],
    });
    const element: HTMLElement =
      TestBed.createComponent(PointsBalanceWidget).nativeElement;
    return { element, api: TestBed.inject(ApiClientFake) };
  }
});
