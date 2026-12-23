import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { WorkflowInspector } from './workflow-inspector/workflow-inspector';
import { WorkflowWays } from './workflow-ways/workflow-ways';

describe('ways of looking at workflows', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = workflowMother.list(3);
    const fixture = TestBed.createComponent(WorkflowWays, {
      bindings: [inputBinding('workflows', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(WorkflowInspector, {
      bindings: [
        inputBinding('workflow', () => workflowMother.build()),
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
