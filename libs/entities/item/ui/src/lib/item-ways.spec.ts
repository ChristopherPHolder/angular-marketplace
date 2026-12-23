import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { itemMother } from '@marketplace/entities/item/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ItemInspector } from './item-inspector/item-inspector';
import { ItemWays } from './item-ways/item-ways';

describe('ways of looking at items', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = itemMother.list(3);
    const fixture = TestBed.createComponent(ItemWays, {
      bindings: [inputBinding('items', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ItemInspector, {
      bindings: [
        inputBinding('item', () => itemMother.build()),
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
