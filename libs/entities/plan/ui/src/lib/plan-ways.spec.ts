import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { planMother } from '@marketplace/entities/plan/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PlanInspector } from './plan-inspector/plan-inspector';
import { PlanWays } from './plan-ways/plan-ways';

describe('ways of looking at plans', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = planMother.list(3);
    const fixture = TestBed.createComponent(PlanWays, {
      bindings: [inputBinding('plans', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PlanInspector, {
      bindings: [
        inputBinding('plan', () => planMother.build()),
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
