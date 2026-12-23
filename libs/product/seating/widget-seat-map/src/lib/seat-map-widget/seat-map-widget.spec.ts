import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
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
import { SeatMapWidget } from '../seat-map-widget/seat-map-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'seat-blocks': [
      'Stalls | 50 | 45 | Close to the stage, flat floor',
      'Left circle | 18 | 60 | Raised, a view from the side',
      'Right circle | 82 | 60 | Raised, a view from the side',
      'Balcony | 50 | 85 | Steep, the whole stage in view',
    ],
  },
});

describe(SeatMapWidget, () => {
  it('explains every number', async () => {
    mountSeatMap();

    const parts = await screen.findAllByRole('listitem');
    expect(parts).toHaveLength(4);
    expect(parts[1].textContent).toContain('Raised, a view from the side');
  });

  it('has a pin for every number, where it belongs', async () => {
    mountSeatMap();

    const pin = await screen.findByText('2', { selector: '.pin' });
    expect(pin.style.insetInlineStart).toBe('18%');
    expect(pin.style.insetBlockStart).toBe('60%');
  });

  it('disappears when there is nothing to show', async () => {
    mountSeatMap({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'Seats are free to choose at the door',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSeatMap({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Seats are free to choose at the door',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSeatMap({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSeatMap({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSeatMap({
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
    TestBed.createComponent(SeatMapWidget);
    return repository;
  }
});
