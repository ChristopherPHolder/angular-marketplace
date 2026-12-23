import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bidderMother } from '@marketplace/entities/bidder/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { BidderInspector } from './bidder-inspector/bidder-inspector';
import { BidderWays } from './bidder-ways/bidder-ways';

describe('ways of looking at bidders', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = bidderMother.list(3);
    const fixture = TestBed.createComponent(BidderWays, {
      bindings: [inputBinding('bidders', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(BidderInspector, {
      bindings: [
        inputBinding('bidder', () => bidderMother.build()),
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
