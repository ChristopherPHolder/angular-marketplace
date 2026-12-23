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
  DispatchSeed,
  provideDispatchFakes,
} from '@marketplace/field-service/dispatch/testing';
import { GapsTodayWidget } from '../gaps-today-widget/gaps-today-widget';

describe(GapsTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountGapsToday({ options: { count: 2 } });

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
    mountGapsToday({ label: 'In a tab' });

    await screen.findAllByText(bookingMother.list(1)[0].listingName);
    expect(
      screen.queryByRole('heading', { name: 'To be scheduled' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountGapsToday({ seed: { bookings: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No gap to fill');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGapsToday({ seed: { bookings: [] } });

    const words = await screen.findByText('No gap to fill');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGapsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountGapsToday();

    expect(
      (await screen.findAllByText(bookingMother.list(1)[0].listingName)).length,
    ).toBeGreaterThan(0);
  });

  function mountGapsToday({
    seed = {
      bookings: bookingMother.list(4, {
        status: 'requested',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DispatchSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDispatchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GapsTodayWidget);
    return repository;
  }
});
