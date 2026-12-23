import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { shipmentMother } from '@marketplace/entities/shipment/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ShipmentInspector } from './shipment-inspector/shipment-inspector';
import { ShipmentWays } from './shipment-ways/shipment-ways';

describe('ways of looking at deliveries', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = shipmentMother.list(3);
    const fixture = TestBed.createComponent(ShipmentWays, {
      bindings: [inputBinding('shipments', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ShipmentInspector, {
      bindings: [
        inputBinding('shipment', () => shipmentMother.build()),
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
