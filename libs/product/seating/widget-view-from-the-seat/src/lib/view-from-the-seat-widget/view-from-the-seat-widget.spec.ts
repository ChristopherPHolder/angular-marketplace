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
  SeatingSeed,
  provideSeatingFakes,
} from '@marketplace/product/seating/testing';
import { ViewFromTheSeatWidget } from '../view-from-the-seat-widget/view-from-the-seat-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'seat-views': [
      '/pictures/view-from-the-seat-1.jpg | From the stalls',
      '/pictures/view-from-the-seat-2.jpg | From the circle',
      '/pictures/view-from-the-seat-3.jpg | From the balcony',
    ],
  },
});

describe(ViewFromTheSeatWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountViewFromTheSeat();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText('From the stalls')[0]).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows every picture', async () => {
    mountViewFromTheSeat();

    expect(
      await screen.findAllByRole('button', { name: /^Show picture/ }),
    ).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountViewFromTheSeat({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'There are no pictures of the view yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountViewFromTheSeat({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are no pictures of the view yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountViewFromTheSeat({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountViewFromTheSeat({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountViewFromTheSeat();

    expect(
      (await screen.findAllByAltText('From the stalls')).length,
    ).toBeGreaterThan(0);
  });

  function mountViewFromTheSeat({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SeatingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSeatingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ViewFromTheSeatWidget);
    return repository;
  }
});
