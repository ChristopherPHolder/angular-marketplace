import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { rentalMother } from '@marketplace/entities/rental/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RentalInspector } from './rental-inspector/rental-inspector';
import { RentalWays } from './rental-ways/rental-ways';

describe('ways of looking at rentals', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = rentalMother.list(3);
    const fixture = TestBed.createComponent(RentalWays, {
      bindings: [inputBinding('rentals', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RentalInspector, {
      bindings: [
        inputBinding('rental', () => rentalMother.build()),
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
