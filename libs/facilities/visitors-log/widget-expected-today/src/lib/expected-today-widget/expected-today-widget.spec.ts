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
  VisitorsLogSeed,
  provideVisitorsLogFakes,
} from '@marketplace/facilities/visitors-log/testing';
import { ExpectedTodayWidget } from '../expected-today-widget/expected-today-widget';

describe(ExpectedTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountExpectedToday({ options: { count: 2 } });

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
    mountExpectedToday({ label: 'In a tab' });

    await screen.findAllByText(bookingMother.list(1)[0].listingName);
    expect(
      screen.queryByRole('heading', { name: 'Expected today' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountExpectedToday({
      seed: { bookings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is expected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpectedToday({ seed: { bookings: [] } });

    const words = await screen.findByText('Nobody is expected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpectedToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExpectedToday();

    expect(
      (await screen.findAllByText(bookingMother.list(1)[0].listingName)).length,
    ).toBeGreaterThan(0);
  });

  function mountExpectedToday({
    seed = {
      bookings: bookingMother.list(4, {
        status: 'confirmed',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VisitorsLogSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVisitorsLogFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExpectedTodayWidget);
    return repository;
  }
});
