// Written by `npm run libraries` from the plan. Changes are overwritten.
import { LayoutDefinition } from '@marketplace/core/layout/util';

export const layouts: readonly LayoutDefinition[] = [
  {
    kind: 'arrangement',
    name: 'stack',
    load: () => import('./layouts/arrangement/stack').then((m) => m.Stack),
  },
  {
    kind: 'arrangement',
    name: 'columns',
    load: () => import('./layouts/arrangement/columns').then((m) => m.Columns),
  },
  {
    kind: 'arrangement',
    name: 'sidebar',
    load: () => import('./layouts/arrangement/sidebar').then((m) => m.Sidebar),
  },
  {
    kind: 'arrangement',
    name: 'even-grid',
    load: () =>
      import('./layouts/arrangement/even-grid').then((m) => m.EvenGrid),
  },
  {
    kind: 'arrangement',
    name: 'masonry',
    load: () => import('./layouts/arrangement/masonry').then((m) => m.Masonry),
  },
  {
    kind: 'arrangement',
    name: 'bento',
    load: () => import('./layouts/arrangement/bento').then((m) => m.Bento),
  },
  {
    kind: 'arrangement',
    name: 'free-grid',
    load: () =>
      import('./layouts/arrangement/free-grid').then((m) => m.FreeGrid),
  },
];
