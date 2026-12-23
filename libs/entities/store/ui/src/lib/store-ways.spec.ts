import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { storeMother } from '@marketplace/entities/store/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { StoreInspector } from './store-inspector/store-inspector';
import { StoreWays } from './store-ways/store-ways';

describe('ways of looking at stores', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = storeMother.list(3);
    const fixture = TestBed.createComponent(StoreWays, {
      bindings: [inputBinding('stores', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(StoreInspector, {
      bindings: [
        inputBinding('store', () => storeMother.build()),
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
