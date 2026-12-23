import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { mediaAssetMother } from '@marketplace/entities/media-asset/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { MediaAssetInspector } from './media-asset-inspector/media-asset-inspector';
import { MediaAssetWays } from './media-asset-ways/media-asset-ways';

describe('ways of looking at files', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = mediaAssetMother.list(3);
    const fixture = TestBed.createComponent(MediaAssetWays, {
      bindings: [inputBinding('mediaAssets', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(MediaAssetInspector, {
      bindings: [
        inputBinding('mediaAsset', () => mediaAssetMother.build()),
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
