import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { taskMother } from '@marketplace/entities/task/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { TaskInspector } from './task-inspector/task-inspector';
import { TaskWays } from './task-ways/task-ways';

describe('ways of looking at tasks', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = taskMother.list(3);
    const fixture = TestBed.createComponent(TaskWays, {
      bindings: [inputBinding('tasks', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(TaskInspector, {
      bindings: [
        inputBinding('task', () => taskMother.build()),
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
