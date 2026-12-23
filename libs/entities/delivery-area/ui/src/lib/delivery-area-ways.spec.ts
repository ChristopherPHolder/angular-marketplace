import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { deliveryAreaMother } from '@marketplace/entities/delivery-area/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { DeliveryAreaInspector } from './delivery-area-inspector/delivery-area-inspector';
import { DeliveryAreaWays } from './delivery-area-ways/delivery-area-ways';

describe('ways of looking at delivery areas', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = deliveryAreaMother.list(3);
    const fixture = TestBed.createComponent(DeliveryAreaWays, {
      bindings: [inputBinding('deliveryAreas', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(DeliveryAreaInspector, {
      bindings: [
        inputBinding('deliveryArea', () => deliveryAreaMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });
});
