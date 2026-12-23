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
  BookingsSeed,
  provideBookingsFakes,
} from '@marketplace/product/bookings/testing';
import { TimeSlotsWidget } from '../time-slots-widget/time-slots-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'free-times': [
      '2026-03-18 | 09:00; 11:00; 14:00',
      '2026-03-19 | 10:00; 16:00',
      '2026-03-23 | 08:00; 12:00; 17:00',
    ],
  },
});

describe(TimeSlotsWidget, () => {
  it('goes on with the time somebody takes', async () => {
    mountTimeSlots();
    const time = (await screen.findAllByRole('button', { name: '10:00' }))[0];

    await userEvent.click(time);

    expect(await screen.findByRole('status')).toBeInstanceOf(HTMLElement);
    expect(time.getAttribute('aria-pressed')).toBe('true');
    await expect
      .poll(() =>
        screen
          .getByRole('link', { name: 'Book this time' })
          .getAttribute('href'),
      )
      .toContain('/wheels/listing/viewings/book-a-viewing?');
  });

  it('has a column for each day', async () => {
    mountTimeSlots();

    const days = await screen.findAllByRole('listitem');
    expect(days).toHaveLength(3);
    expect(days[0].querySelectorAll('button')).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountTimeSlots({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'There are no free times at the moment',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTimeSlots({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are no free times at the moment',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountTimeSlots({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTimeSlots({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTimeSlots({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BookingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideBookingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TimeSlotsWidget);
    return repository;
  }
});
