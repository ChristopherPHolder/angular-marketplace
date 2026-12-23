import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { goalMother } from '@marketplace/entities/goal/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { GoalInspector } from './goal-inspector/goal-inspector';
import { GoalWays } from './goal-ways/goal-ways';

describe('ways of looking at goals', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = goalMother.list(3);
    const fixture = TestBed.createComponent(GoalWays, {
      bindings: [inputBinding('goals', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(GoalInspector, {
      bindings: [
        inputBinding('goal', () => goalMother.build()),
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
