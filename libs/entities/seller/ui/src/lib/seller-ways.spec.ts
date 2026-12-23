import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SellerInspector } from './seller-inspector/seller-inspector';
import { SellerWays } from './seller-ways/seller-ways';

describe('ways of looking at sellers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = sellerMother.list(3);
    const fixture = TestBed.createComponent(SellerWays, {
      bindings: [inputBinding('sellers', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SellerInspector, {
      bindings: [
        inputBinding('seller', () => sellerMother.build()),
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
