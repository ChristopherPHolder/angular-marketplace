// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/my-next-shift': () =>
    import('@marketplace/staff/today/widget-my-next-shift').then(
      (m) => m.MyNextShiftWidget,
    ),
  'shifts/open-shifts': preset('records/explorer/record-list', {
    kind: 'shift',
    title: 'Open shifts',
    empty: 'Every shift has somebody',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'staff/shifts/shift',
    whenEmpty: 'say',
  }),
  'time-clock/clock-in': () =>
    import('@marketplace/staff/time-clock/widget-clock-in').then(
      (m) => m.ClockInWidget,
    ),
  'absences/days-off-left': () =>
    import('@marketplace/staff/absences/widget-days-off-left').then(
      (m) => m.DaysOffLeftWidget,
    ),
  'training/training-due': preset('records/explorer/record-list', {
    kind: 'training',
    title: 'Training due',
    empty: 'You are up to date with your training',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    mine: 'userId',
    link: 'staff/training/course',
    whenEmpty: 'say',
  }),
  'tasks/my-tasks': () =>
    import('@marketplace/staff/tasks/widget-my-tasks').then(
      (m) => m.MyTasksWidget,
    ),
  'colleagues/who-is-here': preset('records/explorer/record-breakdown', {
    kind: 'shift',
    title: 'Who is here',
    empty: 'Nobody has a shift',
    by: 'team',
    partLabel: 'Team',
    valueLabel: 'Shifts',
    whenEmpty: 'say',
  }),
  'first-days/first-days-progress': () =>
    import('@marketplace/staff/first-days/widget-first-days-progress').then(
      (m) => m.FirstDaysProgressWidget,
    ),
};
