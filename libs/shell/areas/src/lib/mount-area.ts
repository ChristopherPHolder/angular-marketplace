import { Route, Routes } from '@angular/router';
import { AreaRegistration } from '@marketplace/core/areas/util';
import { NotFoundPage } from '../not-found/not-found-page/not-found-page';
import { leadToFirstDomain } from './first-domain';
import { mountDomain } from './mount-domain';

/** What an area needs to be somewhere. */
export type Area = Pick<AreaRegistration, 'path' | 'domains' | 'load'>;

/** Some areas only have widgets, and no address. */
export const hasPages = ({ domains }: Area) => domains.length > 0;

/** Where the domains of an area are is only downloaded for somebody who goes there. */
export function mountArea({ path, load }: Area): Route {
  return {
    path,
    loadChildren: async () => {
      const domains = await load();
      return [
        {
          path: '',
          pathMatch: 'full',
          canMatch: [leadToFirstDomain({ path }, domains)],
          children: [],
        },
        ...domains.map(mountDomain),
        { path: '**', component: NotFoundPage },
      ];
    },
  };
}

/** Puts one domain at another address, or nothing while it isn't built. */
export function mountAt(
  path: string,
  [name, domain]: readonly [area: string, domain: string],
  areas: readonly Area[],
): Routes {
  const area = areas.find((one) => one.path === name);
  if (!area?.domains.includes(domain)) return [];
  return [
    {
      path,
      pathMatch: 'full',
      loadChildren: async () =>
        (await area.load())
          .filter((one) => one.path === domain)
          .map((one) => ({ ...mountDomain(one), path: '' })),
    },
  ];
}
