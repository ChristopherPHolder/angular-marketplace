import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { VenueEventInspector } from './venue-event-inspector/venue-event-inspector';
import { VenueEventWays } from './venue-event-ways/venue-event-ways';

describe('ways of looking at events', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = venueEventMother.list(3);
    const fixture = TestBed.createComponent(VenueEventWays, {
      bindings: [inputBinding('venueEvents', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(VenueEventInspector, {
      bindings: [
        inputBinding('venueEvent', () => venueEventMother.build()),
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
