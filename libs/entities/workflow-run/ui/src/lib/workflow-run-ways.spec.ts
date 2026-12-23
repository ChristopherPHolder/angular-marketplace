import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowRunMother } from '@marketplace/entities/workflow-run/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { WorkflowRunInspector } from './workflow-run-inspector/workflow-run-inspector';
import { WorkflowRunWays } from './workflow-run-ways/workflow-run-ways';

describe('ways of looking at runs', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = workflowRunMother.list(3);
    const fixture = TestBed.createComponent(WorkflowRunWays, {
      bindings: [inputBinding('workflowRuns', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(WorkflowRunInspector, {
      bindings: [
        inputBinding('workflowRun', () => workflowRunMother.build()),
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
