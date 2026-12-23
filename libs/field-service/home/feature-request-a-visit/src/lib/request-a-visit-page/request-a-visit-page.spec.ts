import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { BookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { provideHomeFakes } from '@marketplace/field-service/home/testing';
import { RequestAVisitPage } from '../request-a-visit-page/request-a-visit-page';

describe(RequestAVisitPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Starts: '2026-04-02',
      People: 5,
      'Meeting point': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
    );

    expect(
      await screen.findByText('We confirm a time shortly.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(BookingRepositoryFake).refuse(503);
    await fillInForm({
      Starts: '2026-04-02',
      People: 5,
      'Meeting point': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ bookings: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(RequestAVisitPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
