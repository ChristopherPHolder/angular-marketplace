// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const staffArea: AreaRegistration = {
  path: 'staff',
  isForStaff: true,
  domains: [
    'today',
    'shifts',
    'swaps',
    'time-clock',
    'absences',
    'training',
    'tasks',
    'handbook',
    'colleagues',
    'first-days',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'staff',
    {
      today: ['my-next-shift'],
      shifts: ['open-shifts'],
      'time-clock': ['clock-in'],
      absences: ['days-off-left'],
      training: ['training-due'],
      tasks: ['my-tasks'],
      colleagues: ['who-is-here'],
      'first-days': ['first-days-progress'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'task.start',
      module: 'staff/tasks',
      permission: 'staff.tasks.manage',
      load: () =>
        import('@marketplace/staff/tasks/data-access').then((m) => m.taskStart),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
