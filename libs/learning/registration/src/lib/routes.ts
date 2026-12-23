// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('learning/home')],
    loadChildren: () =>
      import('@marketplace/learning/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'catalog',
    canMatch: [moduleGuard('learning/catalog')],
    loadChildren: () =>
      import('@marketplace/learning/catalog/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'lessons',
    canMatch: [moduleGuard('learning/lessons')],
    loadChildren: () =>
      import('@marketplace/learning/lessons/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'exercises',
    canMatch: [moduleGuard('learning/exercises')],
    loadChildren: () =>
      import('@marketplace/learning/exercises/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'exams',
    canMatch: [moduleGuard('learning/exams')],
    loadChildren: () =>
      import('@marketplace/learning/exams/feature-shell').then((m) => m.routes),
  },
  {
    path: 'certificates',
    canMatch: [moduleGuard('learning/certificates')],
    loadChildren: () =>
      import('@marketplace/learning/certificates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'paths',
    canMatch: [moduleGuard('learning/paths')],
    loadChildren: () =>
      import('@marketplace/learning/paths/feature-shell').then((m) => m.routes),
  },
  {
    path: 'webinars',
    canMatch: [moduleGuard('learning/webinars')],
    loadChildren: () =>
      import('@marketplace/learning/webinars/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'course-editor',
    canMatch: [moduleGuard('learning/course-editor')],
    data: { domainPermission: 'learning.course-editor.view' },
    loadChildren: () =>
      import('@marketplace/learning/course-editor/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'groups',
    canMatch: [moduleGuard('learning/groups')],
    data: { domainPermission: 'learning.groups.view' },
    loadChildren: () =>
      import('@marketplace/learning/groups/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
