import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { promotionMother } from '@marketplace/entities/promotion/testing';
import { PromoTileWidget } from '../promo-tile-widget/promo-tile-widget';

describe(PromoTileWidget, () => {
  it('says until when, and leaves out a code it doesn’t have', async () => {
    const promotion = promotionMother.build({
      status: 'active',
      code: undefined,
      endsAt: '2026-04-20T12:00:00Z',
    });
    mountPromoTile({ seed: { promotions: [promotion] } });

    expect(await screen.findByText(/Until .*20/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountPromoTile({
    seed = {
      promotions: promotionMother.list(4, {
        status: 'active',
        endsAt: '2027-04-20T12:00:00Z',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BannersSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(PromoTileWidget);
  }
});
