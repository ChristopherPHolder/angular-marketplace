import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { vehicleMother } from '@marketplace/entities/vehicle/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { VehicleInspector } from './vehicle-inspector/vehicle-inspector';
import { VehicleWays } from './vehicle-ways/vehicle-ways';

describe('ways of looking at vehicles', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = vehicleMother.list(3);
    const fixture = TestBed.createComponent(VehicleWays, {
      bindings: [inputBinding('vehicles', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(VehicleInspector, {
      bindings: [
        inputBinding('vehicle', () => vehicleMother.build()),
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
