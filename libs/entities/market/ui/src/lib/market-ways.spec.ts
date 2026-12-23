import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { marketMother } from '@marketplace/entities/market/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { MarketInspector } from './market-inspector/market-inspector';
import { MarketWays } from './market-ways/market-ways';

describe('ways of looking at markets', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = marketMother.list(3);
    const fixture = TestBed.createComponent(MarketWays, {
      bindings: [inputBinding('markets', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(MarketInspector, {
      bindings: [
        inputBinding('market', () => marketMother.build()),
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
