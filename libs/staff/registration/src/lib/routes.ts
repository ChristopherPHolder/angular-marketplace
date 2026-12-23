// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('staff/today')],
    data: { domainPermission: 'staff.today.view' },
    loadChildren: () =>
      import('@marketplace/staff/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'shifts',
    canMatch: [moduleGuard('staff/shifts')],
    data: { domainPermission: 'staff.shifts.view' },
    loadChildren: () =>
      import('@marketplace/staff/shifts/feature-shell').then((m) => m.routes),
  },
  {
    path: 'swaps',
    canMatch: [moduleGuard('staff/swaps')],
    data: { domainPermission: 'staff.swaps.view' },
    loadChildren: () =>
      import('@marketplace/staff/swaps/feature-shell').then((m) => m.routes),
  },
  {
    path: 'time-clock',
    canMatch: [moduleGuard('staff/time-clock')],
    data: { domainPermission: 'staff.time-clock.view' },
    loadChildren: () =>
      import('@marketplace/staff/time-clock/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'absences',
    canMatch: [moduleGuard('staff/absences')],
    data: { domainPermission: 'staff.absences.view' },
    loadChildren: () =>
      import('@marketplace/staff/absences/feature-shell').then((m) => m.routes),
  },
  {
    path: 'training',
    canMatch: [moduleGuard('staff/training')],
    data: { domainPermission: 'staff.training.view' },
    loadChildren: () =>
      import('@marketplace/staff/training/feature-shell').then((m) => m.routes),
  },
  {
    path: 'tasks',
    canMatch: [moduleGuard('staff/tasks')],
    data: { domainPermission: 'staff.tasks.view' },
    loadChildren: () =>
      import('@marketplace/staff/tasks/feature-shell').then((m) => m.routes),
  },
  {
    path: 'handbook',
    canMatch: [moduleGuard('staff/handbook')],
    data: { domainPermission: 'staff.handbook.view' },
    loadChildren: () =>
      import('@marketplace/staff/handbook/feature-shell').then((m) => m.routes),
  },
  {
    path: 'colleagues',
    canMatch: [moduleGuard('staff/colleagues')],
    data: { domainPermission: 'staff.colleagues.view' },
    loadChildren: () =>
      import('@marketplace/staff/colleagues/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'first-days',
    canMatch: [moduleGuard('staff/first-days')],
    data: { domainPermission: 'staff.first-days.view' },
    loadChildren: () =>
      import('@marketplace/staff/first-days/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
