import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { BookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { provideViewingsFakes } from '@marketplace/listing/viewings/testing';
import { BookAViewingPage } from '../book-a-viewing-page/book-a-viewing-page';

describe(BookAViewingPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Starts: '2026-04-02',
      People: 5,
      'Meeting point': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for this time' }),
    );

    expect(
      await screen.findByText(
        'The seller has your request. We tell you once it is confirmed.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for this time' }),
    );

    await expect
      .poll(() => document.querySelectorAll('[aria-invalid="true"]').length)
      .toBeGreaterThan(0);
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
      await screen.findByRole('button', { name: 'Ask for this time' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideViewingsFakes({ bookings: [] }), provideRouter([])],
    });
    TestBed.createComponent(BookAViewingPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
