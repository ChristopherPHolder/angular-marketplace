import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { offerMother } from '@marketplace/entities/offer/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { OfferInspector } from './offer-inspector/offer-inspector';
import { OfferWays } from './offer-ways/offer-ways';

describe('ways of looking at offers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = offerMother.list(3);
    const fixture = TestBed.createComponent(OfferWays, {
      bindings: [inputBinding('offers', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(OfferInspector, {
      bindings: [
        inputBinding('offer', () => offerMother.build()),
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
