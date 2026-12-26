import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { screen } from '@testing-library/dom';
import { SellerFrame } from './seller-frame';

describe(SellerFrame, () => {
  it('leads to what this market has and this person may open', () => {
    openFrame([
      'selling.overview.view',
      'selling.sales.view',
      'insights.revenue.view',
      'earnings.payouts.view',
    ]);

    expect(
      screen
        // Also those in a group that is folded.
        .getAllByRole('link', { hidden: true })
        .map((link) => link.getAttribute('href')),
    ).toEqual([
      '/cars/selling/overview',
      '/cars/selling/sales',
      '/cars/insights/revenue',
    ]);
  });

  it('has no menu for somebody with one place to go', () => {
    openFrame(['selling.overview.view']);

    expect(screen.queryByRole('navigation')).toBeNull();
  });

  function openFrame(permissions: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'cars',
          modules: ['selling/overview', 'selling/sales', 'insights/revenue'],
        }),
        provideSignedInUser({ id: 'demo:1', name: 'Milo', permissions }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(SellerFrame);
    TestBed.tick();
  }
});
