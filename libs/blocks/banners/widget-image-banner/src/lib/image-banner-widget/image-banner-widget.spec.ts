import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ImageBannerWidget } from '../image-banner-widget/image-banner-widget';

describe(ImageBannerWidget, () => {
  it('shows the pictures of a market that has its own', async () => {
    mountImageBanner({
      options: { pictures: [{ address: 'data:,', shows: 'Our street' }] },
    });

    expect(await screen.findByAltText('Our street')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.queryByAltText(listingMother.list(1)[0].pictures[0].alt),
    ).toBeNull();
  });

  it('shows something new from the market until then', async () => {
    mountImageBanner();

    expect(
      await screen.findByAltText(listingMother.list(1)[0].pictures[0].alt),
    ).toBeInstanceOf(HTMLElement);
  });

  it.each(['full-width', 'split', 'overlay'])(
    'says what matters as “%s”',
    async (design) => {
      mountImageBanner({ design });

      expect(
        (await screen.findAllByText('Have a look around')).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountImageBanner({
    seed = {
      listings: listingMother.list(2, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BannersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ImageBannerWidget);
  }
});
