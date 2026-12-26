import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { GalleryWidget } from '../gallery-widget/gallery-widget';

const listing = listingMother.build({ id: 'demo:1' });

describe(GalleryWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountGallery({ design: 'grid' });

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 2 in full screen',
      }),
    );

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByAltText(listing.pictures[1].alt)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('lets people turn what was seen from all around', async () => {
    const turntable = { src: '/all-around.avif', columns: 6, rows: 4 };
    const [first, ...rest] = listing.pictures;
    const pictures = [{ ...first, turntable }, ...rest];
    mountGallery({ seed: { listings: [{ ...listing, pictures }] } });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Turn it around' }),
    );
    expect(
      await screen.findByRole('slider', { name: 'Turn it around' }),
    ).toBeInstanceOf(HTMLElement);

    await userEvent.click(screen.getByRole('button', { name: 'Stop turning' }));
    await expect.poll(() => screen.queryByRole('slider')).toBeNull();
  });

  it.each([
    'thumbnails-beside',
    'grid',
    'full-bleed',
    'scroller',
    'one-by-one',
  ])('says what matters as “%s”', async (design) => {
    mountGallery({ design });

    expect(
      (await screen.findAllByAltText(listing.pictures[0].alt)).length,
    ).toBeGreaterThan(0);
  });

  function mountGallery({
    seed = { listings: [listing] },
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DetailsSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(GalleryWidget);
  }
});
