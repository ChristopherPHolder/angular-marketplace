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
  PreviewsSeed,
  providePreviewsFakes,
} from '@marketplace/product/previews/testing';
import { BeforeAndAfterWidget } from '../before-and-after-widget/before-and-after-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'restoration-pictures': [
      '/pictures/before-and-after-1.jpg | Before the work',
      '/pictures/before-and-after-2.jpg | During the work',
      '/pictures/before-and-after-3.jpg | After the work',
    ],
  },
});

describe(BeforeAndAfterWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountBeforeAndAfter();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText('Before the work')[0]).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows every picture', async () => {
    mountBeforeAndAfter();

    expect(
      await screen.findAllByRole('button', { name: /^Show picture/ }),
    ).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountBeforeAndAfter({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('It is just as it was made');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBeforeAndAfter({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It is just as it was made');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountBeforeAndAfter({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBeforeAndAfter({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['strip', 'mosaic'])('says what matters as “%s”', async (design) => {
    mountBeforeAndAfter({ design });

    expect(
      (await screen.findAllByAltText('Before the work')).length,
    ).toBeGreaterThan(0);
  });

  function mountBeforeAndAfter({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PreviewsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePreviewsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BeforeAndAfterWidget);
    return repository;
  }
});
