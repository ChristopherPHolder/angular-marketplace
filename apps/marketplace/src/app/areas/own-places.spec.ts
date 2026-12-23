import { Routes } from '@angular/router';
import { areas } from '../registry/areas';

/** Reading the routes of so many domains takes its time on a busy machine. */
const PATIENCE = 30_000;

/** The menu names pages of many areas, and no area knows the others. */
describe('the account menu', () => {
  it(
    'leads only to pages that exist',
    async () => {
      const { OWN_PLACES } = await import(
        '@marketplace/account/profile/widget-account-menu'
      );
      const paths = OWN_PLACES.flatMap(({ places }) => places).map(
        ({ path }) => path,
      );

      const found = await Promise.all(paths.map(isThere));

      expect(paths.filter((_, index) => !found[index])).toEqual([]);
    },
    PATIENCE,
  );

  async function isThere(path: string): Promise<boolean> {
    const [areaName, domainName, page = ''] = path.split('/');
    const area = areas.find((one) => one.path === areaName);
    const domain = (await area?.load())?.find((one) => one.path === domainName);
    const routes = ((await domain?.loadChildren?.()) ?? []) as Routes;
    return routes
      .flatMap((route) => route.children ?? [route])
      .some((one) => one.path === page);
  }
});
