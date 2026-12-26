import { Routes } from '@angular/router';
import { SELLER_AREAS } from '@marketplace/shell/areas';
import { areas } from './registry/areas';

/** Reading the routes of so many domains takes its time on a busy machine. */
const PATIENCE = 30_000;

/** These menus name pages of many areas, and no area knows the others. */
describe('the menus of people who are signed in', () => {
  it(
    'lead only to pages that exist, for what is theirs',
    async () => {
      const { OWN_PLACES } = await import(
        '@marketplace/account/profile/widget-account-menu'
      );
      expect(await missingOf(OWN_PLACES)).toEqual([]);
    },
    PATIENCE,
  );

  it(
    'lead only to pages that exist, for sellers',
    async () => {
      const { SELLER_PLACES } = await import('@marketplace/shell/seller');
      expect(await missingOf(SELLER_PLACES)).toEqual([]);
    },
    PATIENCE,
  );

  it('have everything the areas for sellers have', async () => {
    const { SELLER_PLACES } = await import('@marketplace/shell/seller');
    const named = SELLER_PLACES.flatMap(pathsOf);
    const domains = areas
      .filter(({ path }) => SELLER_AREAS.includes(path))
      .flatMap(({ path, domains }) => domains.map((one) => `${path}/${one}`));

    expect(domains.filter((path) => !named.includes(path))).toEqual([
      // Whoever sells already has started.
      'selling/onboarding',
    ]);
  });

  const pathsOf = ({ places }: Section) => places.map(({ path }) => path);

  async function missingOf(sections: readonly Section[]) {
    const paths = sections.flatMap(pathsOf);
    const found = await Promise.all(paths.map(isThere));
    return paths.filter((_, index) => !found[index]);
  }

  async function isThere(path: string): Promise<boolean> {
    const [areaName, domainName, page = ''] = path.split('/');
    const area = areas.find((one) => one.path === areaName);
    const domain = (await area?.load())?.find((one) => one.path === domainName);
    const routes = ((await domain?.loadChildren?.()) ?? []) as Routes;
    return routes
      .flatMap((route) => route.children ?? [route])
      .some((one) => one.path === page);
  }

  interface Section {
    readonly places: readonly { readonly path: string }[];
  }
});
