import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { appMother } from '@marketplace/entities/app/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { AppInspector } from './app-inspector/app-inspector';
import { AppWays } from './app-ways/app-ways';

describe('ways of looking at apps', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = appMother.list(3);
    const fixture = TestBed.createComponent(AppWays, {
      bindings: [inputBinding('apps', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(AppInspector, {
      bindings: [
        inputBinding('app', () => appMother.build()),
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
