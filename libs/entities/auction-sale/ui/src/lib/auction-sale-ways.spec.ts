import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { auctionSaleMother } from '@marketplace/entities/auction-sale/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { AuctionSaleInspector } from './auction-sale-inspector/auction-sale-inspector';
import { AuctionSaleWays } from './auction-sale-ways/auction-sale-ways';

describe('ways of looking at auctions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = auctionSaleMother.list(3);
    const fixture = TestBed.createComponent(AuctionSaleWays, {
      bindings: [inputBinding('auctionSales', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(AuctionSaleInspector, {
      bindings: [
        inputBinding('auctionSale', () => auctionSaleMother.build()),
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
