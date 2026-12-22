import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/blocks/media/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { GalleryBlockWidget } from '../gallery-block-widget/gallery-block-widget';

describe(GalleryBlockWidget, () => {
  it('shows a picture over the whole screen', async () => {
    mountGalleryBlock({
      options: { pictures: [{ address: 'data:,', shows: 'Our street' }] },
    });

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    expect(await screen.findByRole('button', { name: 'Close' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it.each(['mosaic', 'strip'])('says what matters as “%s”', async (design) => {
    mountGalleryBlock({ design });

    expect(
      (await screen.findAllByText('Have a look inside')).length,
    ).toBeGreaterThan(0);
  });

  function mountGalleryBlock({
    seed = {
      listings: listingMother.list(6, {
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
    TestBed.createComponent(GalleryBlockWidget);
  }
});
