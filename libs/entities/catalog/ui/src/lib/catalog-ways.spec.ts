import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { catalogMother } from '@marketplace/entities/catalog/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CatalogInspector } from './catalog-inspector/catalog-inspector';
import { CatalogWays } from './catalog-ways/catalog-ways';

describe('ways of looking at catalogs', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = catalogMother.list(3);
    const fixture = TestBed.createComponent(CatalogWays, {
      bindings: [inputBinding('catalogs', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CatalogInspector, {
      bindings: [
        inputBinding('catalog', () => catalogMother.build()),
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
