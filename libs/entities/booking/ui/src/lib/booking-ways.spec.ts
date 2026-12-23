import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bookingMother } from '@marketplace/entities/booking/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { BookingInspector } from './booking-inspector/booking-inspector';
import { BookingWays } from './booking-ways/booking-ways';

describe('ways of looking at bookings', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = bookingMother.list(3);
    const fixture = TestBed.createComponent(BookingWays, {
      bindings: [inputBinding('bookings', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(BookingInspector, {
      bindings: [
        inputBinding('booking', () => bookingMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
