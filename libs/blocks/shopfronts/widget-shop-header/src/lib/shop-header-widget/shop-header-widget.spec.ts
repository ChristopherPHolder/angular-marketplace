import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ShopHeaderWidget } from '../shop-header-widget/shop-header-widget';

describe(ShopHeaderWidget, () => {
  it.each(['cover-photo', 'video', 'logo-only'])(
    'says what matters as “%s”',
    async (design) => {
      mountShopHeader({ design });

      expect((await screen.findAllByText('Who we are')).length).toBeGreaterThan(
        0,
      );
    },
  );

  function mountShopHeader(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ShopHeaderWidget);
  }
});
