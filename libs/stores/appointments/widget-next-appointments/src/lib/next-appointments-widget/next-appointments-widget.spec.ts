import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  AppointmentsSeed,
  provideAppointmentsFakes,
} from '@marketplace/stores/appointments/testing';
import { NextAppointmentsWidget } from '../next-appointments-widget/next-appointments-widget';

const booking = bookingMother.build({
  id: 'demo:1',
  status: 'confirmed',
  kind: 'appointment',
  startsAt: '2030-05-04T10:00:00Z',
  endsAt: '2030-05-04T10:30:00Z',
});

describe(NextAppointmentsWidget, () => {
  it('says how far it is', async () => {
    mountNextAppointments();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Confirmed');
  });

  it('says what happens next', async () => {
    mountNextAppointments();

    expect(
      await screen.findByText('Have the goods ready before they arrive.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountNextAppointments({
      seed: { bookings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody has an appointment');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextAppointments({ seed: { bookings: [] } });

    const words = await screen.findByText('Nobody has an appointment');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextAppointments({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextAppointments();

    expect(
      (await screen.findAllByText(bookingTitle(booking))).length,
    ).toBeGreaterThan(0);
  });

  function mountNextAppointments({
    seed = { bookings: [booking] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AppointmentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAppointmentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextAppointmentsWidget);
    return repository;
  }
});
