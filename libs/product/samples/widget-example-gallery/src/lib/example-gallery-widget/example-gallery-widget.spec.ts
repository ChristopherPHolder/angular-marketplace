import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SamplesSeed,
  provideSamplesFakes,
} from '@marketplace/product/samples/testing';
import { ExampleGalleryWidget } from '../example-gallery-widget/example-gallery-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    examples: [
      '/pictures/example-gallery-1.jpg | A garden bench',
      '/pictures/example-gallery-2.jpg | A shelf',
      '/pictures/example-gallery-3.jpg | A window box',
    ],
  },
});

describe(ExampleGalleryWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountExampleGallery();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText('A garden bench')[0]).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows every picture', async () => {
    mountExampleGallery();

    expect(
      await screen.findAllByRole('button', { name: /^Show picture/ }),
    ).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountExampleGallery({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('Nobody has shown anything yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExampleGallery({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nobody has shown anything yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountExampleGallery({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExampleGallery({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['strip', 'mosaic'])('says what matters as “%s”', async (design) => {
    mountExampleGallery({ design });

    expect(
      (await screen.findAllByAltText('A garden bench')).length,
    ).toBeGreaterThan(0);
  });

  function mountExampleGallery({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SamplesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSamplesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExampleGalleryWidget);
    return repository;
  }
});
