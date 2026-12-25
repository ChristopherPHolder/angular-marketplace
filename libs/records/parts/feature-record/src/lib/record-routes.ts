import { Route, Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';
import { RecordGroup, RecordKind } from '@marketplace/records/parts/util';
import { loadRecordSource } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';

/**
 * A list and a record page for each kind of thing in a group. All of them share
 * two pages: what is different comes with the route, and is loaded with it.
 */
export function recordRoutes(group: RecordGroup): Routes {
  const { domain, entries } = group;
  return [
    {
      path: '',
      canMatch: [permissionGuard(`records.${domain}.view`)],
      children: [
        { path: '', pathMatch: 'full', redirectTo: entries[0].path },
        ...entries.flatMap((entry): Route[] => [
          {
            path: entry.path,
            title: entry.labelMany,
            data: { group, entry },
            resolve: {
              page: pageLayout(`records/${domain}/${entry.path}`),
              kind: () => loadKind(entry.kind),
            },
            loadComponent: async () =>
              (await import('./record-list-page/record-list-page'))
                .RecordListPage,
          },
          {
            path: `${entry.path}/:id`,
            title: entry.label,
            data: { group, entry },
            resolve: {
              page: pageLayout(`records/${domain}/${entry.page}`),
              kind: () => loadKind(entry.kind),
            },
            loadComponent: async () =>
              (await import('./record-page/record-page')).RecordPage,
          },
        ]),
      ],
    },
  ];
}

async function loadKind(kind: string): Promise<RecordKind> {
  const [source, views] = await Promise.all([
    loadRecordSource(kind),
    loadRecordViews(kind),
  ]);
  return { ...source, views };
}
