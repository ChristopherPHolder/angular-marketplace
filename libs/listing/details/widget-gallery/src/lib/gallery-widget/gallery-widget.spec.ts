import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { GalleryOptions } from '../gallery-options';
import { GallerySettings } from '../gallery-settings/gallery-settings';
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

  it('disappears when there is nothing to show', async () => {
    mountGallery({ seed: { listings: [{ ...listing, pictures: [] }] } });

    const words = await screen.findByText('There are no pictures yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGallery({
      seed: { listings: [{ ...listing, pictures: [] }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There are no pictures yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountGallery({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGallery({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each([
    'thumbnails-beside',
    'thumbnails-below',
    'grid',
    'scroller',
    'zoom',
    'full-bleed',
    'video-first',
  ])('says what matters as “%s”', async (design) => {
    mountGallery({ design });

    expect(
      (await screen.findAllByAltText(listing.pictures[0].alt)).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'Shape of the pictures': '3 / 4' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ ratio: '3 / 4' });
  });

  function mountGallery({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DetailsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes(seed),
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GalleryWidget);
    return repository;
  }

  function mountSettings(options: Partial<GalleryOptions>) {
    const optionsChange = vi.fn<(options: Partial<GalleryOptions>) => void>();
    TestBed.createComponent(GallerySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
