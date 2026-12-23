import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { addressMother } from '@marketplace/entities/address/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { AddressInspector } from './address-inspector/address-inspector';
import { AddressWays } from './address-ways/address-ways';

describe('ways of looking at addresses', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = addressMother.list(3);
    const fixture = TestBed.createComponent(AddressWays, {
      bindings: [inputBinding('addresses', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(AddressInspector, {
      bindings: [
        inputBinding('address', () => addressMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(3);
  });
});
