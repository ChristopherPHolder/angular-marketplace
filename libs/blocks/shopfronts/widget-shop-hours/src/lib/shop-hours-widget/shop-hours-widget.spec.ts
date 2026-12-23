import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ShopHoursWidget } from '../shop-hours-widget/shop-hours-widget';

describe(ShopHoursWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountShopHours();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(2);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountShopHours();

    expect(
      (await screen.findAllByText('Monday to Friday')).length,
    ).toBeGreaterThan(0);
  });

  function mountShopHours(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ShopHoursWidget);
  }
});
