import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { releaseMother } from '@marketplace/entities/release/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ReleaseInspector } from './release-inspector/release-inspector';
import { ReleaseWays } from './release-ways/release-ways';

describe('ways of looking at releases', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = releaseMother.list(3);
    const fixture = TestBed.createComponent(ReleaseWays, {
      bindings: [inputBinding('releases', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ReleaseInspector, {
      bindings: [
        inputBinding('release', () => releaseMother.build()),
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
