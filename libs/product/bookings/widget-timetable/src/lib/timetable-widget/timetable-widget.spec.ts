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
import { TimetableWidget } from '../timetable-widget/timetable-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    timetable: [
      'Monday | 18:00 | Beginners | 4',
      'Wednesday | 19:30 | Open practice | 8',
      'Saturday | 10:00 | Advanced | 2',
    ],
  },
});

describe(TimetableWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountTimetable();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(4);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountTimetable({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('There is no timetable yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTimetable({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is no timetable yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountTimetable({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTimetable({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTimetable();

    expect((await screen.findAllByText('Monday')).length).toBeGreaterThan(0);
  });

  function mountTimetable({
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
    TestBed.createComponent(TimetableWidget);
    return repository;
  }
});
