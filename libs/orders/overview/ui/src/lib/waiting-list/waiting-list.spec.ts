import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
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
        until: '2126-12-24T10:00:00Z',
      },
    ]);

    expect(screen.getByText(/^Until .*24/)).toBeInstanceOf(HTMLElement);
  });

  it('has the first few, and the others when somebody asks', async () => {
    showTasks(
      Array.from({ length: 6 }, (_, index) => ({
        id: `${index}`,
        kind: 'pay',
        about: `Thing ${index}`,
        path: 'orders/history',
        params: {},
      })),
    );
    expect(screen.getAllByRole('link')).toHaveLength(4);

    await userEvent.click(screen.getByRole('button', { name: 'Show 2 more' }));

    await expect.poll(() => screen.getAllByRole('link').length).toBe(6);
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
