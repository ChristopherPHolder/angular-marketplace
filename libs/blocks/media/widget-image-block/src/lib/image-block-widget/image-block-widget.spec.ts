import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/blocks/media/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ImageBlockWidget } from '../image-block-widget/image-block-widget';

describe(ImageBlockWidget, () => {
  it('says below the picture what a market wrote', async () => {
    mountImageBlock({
      options: {
        ...{ pictures: [{ address: 'data:,', shows: 'Our street' }] },
        caption: 'Where it all began',
        link: 'search/results',
      },
    });

    expect(await screen.findByText('Where it all began')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole('link', { name: 'Our street' })).toHaveProperty(
      'pathname',
      '/wheels/search/results',
    );
  });

  it('keeps the shape of a picture whose size is known', async () => {
    mountImageBlock({
      options: {
        pictures: [
          { address: 'data:,', shows: 'A banner', width: 420, height: 100 },
        ],
      },
    });

    const picture = await screen.findByAltText<HTMLImageElement>('A banner');
    expect([picture.width, picture.height]).toEqual([420, 100]);
  });

  it('says what matters', async () => {
    mountImageBlock();

    expect(
      (await screen.findAllByAltText(listingMother.list(1)[0].pictures[0].alt))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountImageBlock({
    seed = {
      listings: listingMother.list(2, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: MediaSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMediaFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ImageBlockWidget);
  }
});
