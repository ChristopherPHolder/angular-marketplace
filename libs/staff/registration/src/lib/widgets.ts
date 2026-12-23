// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/my-next-shift': () =>
    import('@marketplace/staff/today/widget-my-next-shift').then(
      (m) => m.MyNextShiftWidget,
    ),
  'shifts/open-shifts': () =>
    import('@marketplace/staff/shifts/widget-open-shifts').then(
      (m) => m.OpenShiftsWidget,
    ),
  'time-clock/clock-in': () =>
    import('@marketplace/staff/time-clock/widget-clock-in').then(
      (m) => m.ClockInWidget,
    ),
  'absences/days-off-left': () =>
    import('@marketplace/staff/absences/widget-days-off-left').then(
      (m) => m.DaysOffLeftWidget,
    ),
  'training/training-due': () =>
    import('@marketplace/staff/training/widget-training-due').then(
      (m) => m.TrainingDueWidget,
    ),
  'tasks/my-tasks': () =>
    import('@marketplace/staff/tasks/widget-my-tasks').then(
      (m) => m.MyTasksWidget,
    ),
  'colleagues/who-is-here': () =>
    import('@marketplace/staff/colleagues/widget-who-is-here').then(
      (m) => m.WhoIsHereWidget,
    ),
  'first-days/first-days-progress': () =>
    import('@marketplace/staff/first-days/widget-first-days-progress').then(
      (m) => m.FirstDaysProgressWidget,
    ),
};
