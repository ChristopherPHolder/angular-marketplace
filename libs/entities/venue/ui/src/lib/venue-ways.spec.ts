import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { VenueInspector } from './venue-inspector/venue-inspector';
import { VenueWays } from './venue-ways/venue-ways';

describe('ways of looking at halls', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = venueMother.list(3);
    const fixture = TestBed.createComponent(VenueWays, {
      bindings: [inputBinding('venues', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(VenueInspector, {
      bindings: [
        inputBinding('venue', () => venueMother.build()),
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
