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
import { StayCalendarWidget } from '../stay-calendar-widget/stay-calendar-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'booked-nights': ['2026-04-10 | 2026-04-14', '2026-04-22 | 2026-04-27'],
  },
});

describe(StayCalendarWidget, () => {
  it('goes on with the days somebody picks', async () => {
    mountStayCalendar();
    const days = await screen.findAllByRole('gridcell');
    const free = days.flatMap((day) => [
      ...day.querySelectorAll(
        'button:not([aria-disabled="true"]):not(:disabled)',
      ),
    ]);

    await userEvent.click(free[0]);
    await userEvent.click(free[2]);

    expect((await screen.findByRole('status')).textContent).toContain(
      '2 nights',
    );
  });

  it('says which days are taken', async () => {
    mountStayCalendar();

    await screen.findByText('Taken');
    expect(screen.getAllByText(/ – /)).toHaveLength(2);
  });

  it('needs a page that is about one', async () => {
    mountStayCalendar({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStayCalendar({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountStayCalendar({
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
    TestBed.createComponent(StayCalendarWidget);
    return repository;
  }
});

beforeEach(() =>
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-04-01T12:00:00Z') }),
);
afterEach(() => vi.useRealTimers());
