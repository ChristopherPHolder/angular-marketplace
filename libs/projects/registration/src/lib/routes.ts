// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('projects/home')],
    data: { domainPermission: 'projects.home.view' },
    loadChildren: () =>
      import('@marketplace/projects/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'boards',
    canMatch: [moduleGuard('projects/boards')],
    data: { domainPermission: 'projects.boards.view' },
    loadChildren: () =>
      import('@marketplace/projects/boards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'milestones',
    canMatch: [moduleGuard('projects/milestones')],
    data: { domainPermission: 'projects.milestones.view' },
    loadChildren: () =>
      import('@marketplace/projects/milestones/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'resources',
    canMatch: [moduleGuard('projects/resources')],
    data: { domainPermission: 'projects.resources.view' },
    loadChildren: () =>
      import('@marketplace/projects/resources/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'time-on-projects',
    canMatch: [moduleGuard('projects/time-on-projects')],
    data: { domainPermission: 'projects.time-on-projects.view' },
    loadChildren: () =>
      import('@marketplace/projects/time-on-projects/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'risks',
    canMatch: [moduleGuard('projects/risks')],
    data: { domainPermission: 'projects.risks.view' },
    loadChildren: () =>
      import('@marketplace/projects/risks/feature-shell').then((m) => m.routes),
  },
  {
    path: 'change-requests',
    canMatch: [moduleGuard('projects/change-requests')],
    data: { domainPermission: 'projects.change-requests.view' },
    loadChildren: () =>
      import('@marketplace/projects/change-requests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'project-budgets',
    canMatch: [moduleGuard('projects/project-budgets')],
    data: { domainPermission: 'projects.project-budgets.view' },
    loadChildren: () =>
      import('@marketplace/projects/project-budgets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'meetings',
    canMatch: [moduleGuard('projects/meetings')],
    data: { domainPermission: 'projects.meetings.view' },
    loadChildren: () =>
      import('@marketplace/projects/meetings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'templates',
    canMatch: [moduleGuard('projects/templates')],
    data: { domainPermission: 'projects.templates.view' },
    loadChildren: () =>
      import('@marketplace/projects/templates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'vendors-on-projects',
    canMatch: [moduleGuard('projects/vendors-on-projects')],
    data: { domainPermission: 'projects.vendors-on-projects.view' },
    loadChildren: () =>
      import('@marketplace/projects/vendors-on-projects/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'lessons',
    canMatch: [moduleGuard('projects/lessons')],
    data: { domainPermission: 'projects.lessons.view' },
    loadChildren: () =>
      import('@marketplace/projects/lessons/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
