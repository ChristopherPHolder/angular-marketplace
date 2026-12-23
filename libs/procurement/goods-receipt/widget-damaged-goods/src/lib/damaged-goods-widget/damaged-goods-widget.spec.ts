import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DamagedGoodsWidget } from '../damaged-goods-widget/damaged-goods-widget';

describe(DamagedGoodsWidget, () => {
  it('numbers the steps in their order', async () => {
    mountDamagedGoods();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Take pictures/);
  });

  it('says what matters', async () => {
    mountDamagedGoods();

    expect(
      (await screen.findAllByText('Look at the parcel')).length,
    ).toBeGreaterThan(0);
  });

  function mountDamagedGoods(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DamagedGoodsWidget);
  }
});
