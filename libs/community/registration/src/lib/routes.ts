// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'forums',
    canMatch: [moduleGuard('community/forums')],
    loadChildren: () =>
      import('@marketplace/community/forums/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'groups',
    canMatch: [moduleGuard('community/groups')],
    loadChildren: () =>
      import('@marketplace/community/groups/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'stories',
    canMatch: [moduleGuard('community/stories')],
    loadChildren: () =>
      import('@marketplace/community/stories/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'members',
    canMatch: [moduleGuard('community/members')],
    loadChildren: () =>
      import('@marketplace/community/members/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'experts',
    canMatch: [moduleGuard('community/experts')],
    loadChildren: () =>
      import('@marketplace/community/experts/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
