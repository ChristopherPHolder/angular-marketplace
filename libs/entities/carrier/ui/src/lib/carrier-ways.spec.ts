import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { carrierMother } from '@marketplace/entities/carrier/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CarrierInspector } from './carrier-inspector/carrier-inspector';
import { CarrierWays } from './carrier-ways/carrier-ways';

describe('ways of looking at carriers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = carrierMother.list(3);
    const fixture = TestBed.createComponent(CarrierWays, {
      bindings: [inputBinding('carriers', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CarrierInspector, {
      bindings: [
        inputBinding('carrier', () => carrierMother.build()),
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
