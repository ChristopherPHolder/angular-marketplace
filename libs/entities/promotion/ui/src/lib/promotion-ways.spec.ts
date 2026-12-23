import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { promotionMother } from '@marketplace/entities/promotion/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PromotionInspector } from './promotion-inspector/promotion-inspector';
import { PromotionWays } from './promotion-ways/promotion-ways';

describe('ways of looking at promotions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = promotionMother.list(3);
    const fixture = TestBed.createComponent(PromotionWays, {
      bindings: [inputBinding('promotions', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PromotionInspector, {
      bindings: [
        inputBinding('promotion', () => promotionMother.build()),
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
