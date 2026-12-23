import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  HolidaysSeed,
  provideHolidaysFakes,
} from '@marketplace/seller-success/holidays/testing';
import { ShopClosedSoonWidget } from '../shop-closed-soon-widget/shop-closed-soon-widget';

describe(ShopClosedSoonWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountShopClosedSoon();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Pause your listings and set a note, so buyers know when you are back.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountShopClosedSoon();

    const link = await screen.findByRole('link', { name: 'Set up holidays' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/seller-success/holidays');
  });

  it('says what matters', async () => {
    mountShopClosedSoon();

    expect(
      (
        await screen.findAllByText(
          'Pause your listings and set a note, so buyers know when you are back.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountShopClosedSoon({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HolidaysSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHolidaysFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ShopClosedSoonWidget);
  }
});
