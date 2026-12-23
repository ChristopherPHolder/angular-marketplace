import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { WaitingTask } from '@marketplace/orders/overview/util';
import { provideOverviewFakes } from '@marketplace/orders/overview/testing';
import { WaitingList } from './waiting-list';

describe(WaitingList, () => {
  it('leads to where the thing is done, with its order', async () => {
    showTasks([
      {
        id: 'one',
        kind: 'pick-up',
        about: 'Oak table',
        path: 'orders/handover',
        params: { orderId: 'demo:4' },
      },
    ]);

    const link = await screen.findByRole('link', {
      name: /Pick it up/,
    });

    await expect
      .poll(() => link.getAttribute('href'))
      .toContain('orders/handover?orderId=demo:4');
  });

  it('says until when', () => {
    showTasks([
      {
        id: 'one',
        kind: 'answer-claim',
        about: 'Broken chair',
        path: 'orders/claims/claim/demo:1',
        params: {},
        until: '2026-12-24T10:00:00Z',
      },
    ]);

    expect(screen.getByText(/^Until .*24/)).toBeInstanceOf(HTMLElement);
  });

  function showTasks(tasks: readonly WaitingTask[]) {
    TestBed.configureTestingModule({
      providers: [
        provideOverviewFakes(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(WaitingList, {
      bindings: [inputBinding('tasks', () => tasks)],
    }).detectChanges();
  }
});
