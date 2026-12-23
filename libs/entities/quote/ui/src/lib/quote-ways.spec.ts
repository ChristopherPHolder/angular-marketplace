import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { QuoteInspector } from './quote-inspector/quote-inspector';
import { QuoteWays } from './quote-ways/quote-ways';

describe('ways of looking at quotes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = quoteMother.list(3);
    const fixture = TestBed.createComponent(QuoteWays, {
      bindings: [inputBinding('quotes', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(QuoteInspector, {
      bindings: [
        inputBinding('quote', () => quoteMother.build()),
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
