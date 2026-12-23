import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { assetMother } from '@marketplace/entities/asset/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { AssetInspector } from './asset-inspector/asset-inspector';
import { AssetWays } from './asset-ways/asset-ways';

describe('ways of looking at things to lend', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = assetMother.list(3);
    const fixture = TestBed.createComponent(AssetWays, {
      bindings: [inputBinding('assets', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(AssetInspector, {
      bindings: [
        inputBinding('asset', () => assetMother.build()),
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
