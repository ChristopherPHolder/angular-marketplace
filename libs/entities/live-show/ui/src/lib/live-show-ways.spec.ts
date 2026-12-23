import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { liveShowMother } from '@marketplace/entities/live-show/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { LiveShowInspector } from './live-show-inspector/live-show-inspector';
import { LiveShowWays } from './live-show-ways/live-show-ways';

describe('ways of looking at live shows', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = liveShowMother.list(3);
    const fixture = TestBed.createComponent(LiveShowWays, {
      bindings: [inputBinding('liveShows', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(LiveShowInspector, {
      bindings: [
        inputBinding('liveShow', () => liveShowMother.build()),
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
