import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  AvailabilityCalendarSeed,
  provideAvailabilityCalendarFakes,
} from '@marketplace/rentals/availability-calendar/testing';
import { ConflictsWidget } from '../conflicts-widget/conflicts-widget';

describe(ConflictsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountConflicts({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(bookingMother.list(4).map((one) => one.listingName)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountConflicts({ label: 'In a tab' });

    await screen.findAllByText(bookingMother.list(1)[0].listingName);
    expect(
      screen.queryByRole('heading', { name: 'Requests to sort out' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountConflicts({ seed: { bookings: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No booking collides with another');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountConflicts({ seed: { bookings: [] } });

    const words = await screen.findByText('No booking collides with another');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountConflicts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountConflicts();

    expect(
      (await screen.findAllByText(bookingMother.list(1)[0].listingName)).length,
    ).toBeGreaterThan(0);
  });

  function mountConflicts({
    seed = {
      bookings: bookingMother.list(4, {
        status: 'requested',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AvailabilityCalendarSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAvailabilityCalendarFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ConflictsWidget);
    return repository;
  }
});
