import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { syncRunMother } from '@marketplace/entities/sync-run/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SyncRunInspector } from './sync-run-inspector/sync-run-inspector';
import { SyncRunWays } from './sync-run-ways/sync-run-ways';

describe('ways of looking at sync runs', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = syncRunMother.list(3);
    const fixture = TestBed.createComponent(SyncRunWays, {
      bindings: [inputBinding('syncRuns', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SyncRunInspector, {
      bindings: [
        inputBinding('syncRun', () => syncRunMother.build()),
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
