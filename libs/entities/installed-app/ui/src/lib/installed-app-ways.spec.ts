import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { installedAppMother } from '@marketplace/entities/installed-app/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { InstalledAppInspector } from './installed-app-inspector/installed-app-inspector';
import { InstalledAppWays } from './installed-app-ways/installed-app-ways';

describe('ways of looking at installed apps', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = installedAppMother.list(3);
    const fixture = TestBed.createComponent(InstalledAppWays, {
      bindings: [inputBinding('installedApps', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(InstalledAppInspector, {
      bindings: [
        inputBinding('installedApp', () => installedAppMother.build()),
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
