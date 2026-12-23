import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { storagePlaceMother } from '@marketplace/entities/storage-place/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { StoragePlaceInspector } from './storage-place-inspector/storage-place-inspector';
import { StoragePlaceWays } from './storage-place-ways/storage-place-ways';

describe('ways of looking at storage places', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = storagePlaceMother.list(3);
    const fixture = TestBed.createComponent(StoragePlaceWays, {
      bindings: [inputBinding('storagePlaces', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(StoragePlaceInspector, {
      bindings: [
        inputBinding('storagePlace', () => storagePlaceMother.build()),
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
