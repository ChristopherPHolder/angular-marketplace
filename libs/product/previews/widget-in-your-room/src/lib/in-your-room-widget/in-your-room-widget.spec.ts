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
import { InYourRoomWidget } from '../in-your-room-widget/in-your-room-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'room-pictures': [
      '/pictures/in-your-room-1.jpg | In a bright living room',
      '/pictures/in-your-room-2.jpg | In a small study',
      '/pictures/in-your-room-3.jpg | In a hallway',
    ],
  },
});

describe(InYourRoomWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountInYourRoom();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText('In a bright living room')[0]).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows every picture', async () => {
    mountInYourRoom();

    expect(
      await screen.findAllByRole('button', { name: /^Show picture/ }),
    ).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountInYourRoom({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'There are no pictures of it in a room',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountInYourRoom({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are no pictures of it in a room',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountInYourRoom({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountInYourRoom({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountInYourRoom();

    expect(
      (await screen.findAllByAltText('In a bright living room')).length,
    ).toBeGreaterThan(0);
  });

  function mountInYourRoom({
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
    TestBed.createComponent(InYourRoomWidget);
    return repository;
  }
});
