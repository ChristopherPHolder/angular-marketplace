import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `task.start`: opens “hand out a task”, and passes on what it is about. */
export const taskStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate(
    [marketUrl(market, 'staff/tasks/hand-out-a-task')],
    { queryParams: params },
  );
};
