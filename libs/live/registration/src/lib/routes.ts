// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('live/home')],
    loadChildren: () =>
      import('@marketplace/live/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'shows',
    canMatch: [moduleGuard('live/shows')],
    loadChildren: () =>
      import('@marketplace/live/shows/feature-shell').then((m) => m.routes),
  },
  {
    path: 'room',
    canMatch: [moduleGuard('live/room')],
    loadChildren: () =>
      import('@marketplace/live/room/feature-shell').then((m) => m.routes),
  },
  {
    path: 'replays',
    canMatch: [moduleGuard('live/replays')],
    loadChildren: () =>
      import('@marketplace/live/replays/feature-shell').then((m) => m.routes),
  },
  {
    path: 'planning',
    canMatch: [moduleGuard('live/planning')],
    data: { domainPermission: 'live.planning.view' },
    loadChildren: () =>
      import('@marketplace/live/planning/feature-shell').then((m) => m.routes),
  },
  {
    path: 'control-room',
    canMatch: [moduleGuard('live/control-room')],
    data: { domainPermission: 'live.control-room.view' },
    loadChildren: () =>
      import('@marketplace/live/control-room/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'audience',
    canMatch: [moduleGuard('live/audience')],
    loadChildren: () =>
      import('@marketplace/live/audience/feature-shell').then((m) => m.routes),
  },
  {
    path: 'moderation',
    canMatch: [moduleGuard('live/moderation')],
    data: { domainPermission: 'live.moderation.view' },
    loadChildren: () =>
      import('@marketplace/live/moderation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'results',
    canMatch: [moduleGuard('live/results')],
    data: { domainPermission: 'live.results.view' },
    loadChildren: () =>
      import('@marketplace/live/results/feature-shell').then((m) => m.routes),
  },
  {
    path: 'hosts',
    canMatch: [moduleGuard('live/hosts')],
    loadChildren: () =>
      import('@marketplace/live/hosts/feature-shell').then((m) => m.routes),
  },
];
