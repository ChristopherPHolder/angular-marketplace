import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowRunMother } from '@marketplace/entities/workflow-run/testing';
import { RunList } from './run-list';

describe(RunList, () => {
  it('says why it started and where it stopped', async () => {
    const run = workflowRunMother.build({
      id: 'demo:4',
      status: 'failed',
      workflowName: 'Check large orders',
      startedBy: 'order.placed',
      problem: 'Nobody could be reached',
      steps: [
        {
          stepId: 's2',
          name: 'Write to somebody',
          type: 'action',
          result: 'failed',
          startedAt: '2026-03-09T12:00:00Z',
          milliseconds: 40,
          attempts: 3,
        },
      ],
    });
    TestBed.configureTestingModule({
      providers: [provideMarket(), provideRouter([])],
    });
    TestBed.createComponent(RunList, {
      bindings: [inputBinding('runs', () => [run])],
    });

    const line = within(await screen.findByRole('listitem'));

    expect(line.getByRole('link', { name: 'Check large orders' })).toBeTruthy();
    expect(line.getByText('An order was placed')).toBeTruthy();
    expect(line.getByText('Write to somebody')).toBeTruthy();
    expect(line.getByText('Nobody could be reached')).toBeTruthy();
  });
});
