import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { taskStart } from './task-start';

describe('taskStart', () => {
  it('opens the page about what was pressed', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });

    await TestBed.runInInjectionContext(() =>
      taskStart({ listingId: 'demo:4' }),
    );

    expect(TestBed.inject(Router).url).toBe(
      '/wheels/staff/tasks/hand-out-a-task?listingId=demo:4',
    );
  });
});
