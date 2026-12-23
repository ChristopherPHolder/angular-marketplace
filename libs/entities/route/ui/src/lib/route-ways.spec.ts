import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { routeMother } from '@marketplace/entities/route/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RouteInspector } from './route-inspector/route-inspector';
import { RouteWays } from './route-ways/route-ways';

describe('ways of looking at rounds', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = routeMother.list(3);
    const fixture = TestBed.createComponent(RouteWays, {
      bindings: [inputBinding('routes', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RouteInspector, {
      bindings: [
        inputBinding('route', () => routeMother.build()),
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
