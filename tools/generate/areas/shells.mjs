/** `<area>/<domain>/feature-shell`: the addresses of a domain. */
import { permissionFor } from '../names.mjs';
import { importPathOf } from '../../libraries/config-files.mjs';
import { featuresOf, isReport, map } from '../../map/libraries.mjs';
import { library, plain, spec } from './code.mjs';
import { domainOf } from './domain.mjs';
import { tag } from './page-list.mjs';
import { titleOf } from './pages.mjs';

/**
 * What makes a report different is written by hand, in `reports.ts` next to the
 * routes. A shell with reports is `handwritten` from then on.
 */
const descriptionOf = ({ slug }) => slug.replaceAll('-', '_').toUpperCase();

export function shellFiles(at) {
  const domain = domainOf(at.domain);
  const { access, areaName, name, path, signedInPages } = domain;
  const needsSignIn = (page) =>
    access === 'signed-in' || signedInPages.includes(page.name);
  const all = [
    ...(domain.isAlwaysOn ? [] : [`moduleGuard('${path}')`]),
    ...(access === 'permission'
      ? [`permissionGuard('${permissionFor(areaName, name)}')`]
      : []),
    ...(access === 'signed-in' ? ['signedInGuard'] : []),
  ];
  const addressOf = (page) =>
    [page.isFirst ? '' : page.slug, page.needsId ? ':id' : '']
      .filter(Boolean)
      .join('/');
  // An id fits everything, so words come first.
  const pages = [...domain.pages].sort(
    (a, b) =>
      Number(addressOf(a).startsWith(':')) -
      Number(addressOf(b).startsWith(':')),
  );
  const own = (page) =>
    access === 'anyone' && needsSignIn(page) ? ['signedInGuard'] : [];
  const features = featuresOf(
    map.areas
      .find((area) => area.name === areaName)
      .domains.find((one) => one.name === name),
    areaName,
  );
  const libraryOf = (page) =>
    features.find(({ pages }) => pages.includes(page.name)).library;
  const routeOf = (page) => `{
        path: '${addressOf(page)}',${addressOf(page) ? '' : "\n        pathMatch: 'full',"}
        title: ${isReport(page.kind) ? `${descriptionOf(page)}.title` : JSON.stringify(titleOf(page))},${own(page).length ? `\n        canMatch: [${own(page).join(', ')}],` : ''}
${
  isReport(page.kind)
    ? `        data: { report: ${descriptionOf(page)} },
`
    : ''
}        resolve: { page: pageLayout('${page.configName}') },
        loadComponent: async () => ${
          isReport(page.kind)
            ? `(await import('@marketplace/core/reporting/feature')).ReportPage`
            : `(await import('${importPathOf(`${path}/${libraryOf(page)}`)}')).${page.className}`
        },
      }`;
  const reports = pages.filter(({ kind }) => isReport(kind)).map(descriptionOf);
  const code = `${
    reports.length
      ? `import { ${reports.join(', ')} } from './reports';
`
      : ''
  }/**
 * ${domain.purpose}
 *${
   [
     access === 'permission' &&
       ` Only for people with \`${permissionFor(areaName, name)}\`.`,
     access === 'signed-in' && ' Visitors sign in first.',
     !domain.isAlwaysOn &&
       ' Where a market switched it off, these pages don’t exist.',
   ]
     .filter(Boolean)
     .join('') || ' Every market has these pages.'
 }
 */
export const routes: Routes = [
  ${
    all.length
      ? `{
    path: '',
    canMatch: [${all.join(', ')}],
    children: [
      ${pages.map(routeOf).join(',\n      ')},
    ],
  },`
      : `${pages.map(routeOf).join(',\n  ')},`
  }
];
`;
  const plainPage = pages.find(
    (page) => !page.needsId && (access !== 'anyone' || own(page).length),
  );
  const protectedAddress =
    plainPage && [path, addressOf(plainPage)].filter(Boolean).join('/');
  const anyPage = pages.find((page) => !page.needsId) ?? pages[0];
  const anyAddress = [path, addressOf(anyPage).replace(':id', 'demo:1')]
    .filter(Boolean)
    .join('/');
  const tests = [
    `it('has a page behind every address', async () => {
    await expect(pagesBehind(routes)).resolves.toEqual({
      ${pages.map((page) => `'${addressOf(page)}': '${isReport(page.kind) ? 'core-report-page' : tag({ domain, name: page.className })}'`).join(',\n      ')},
    });
  });`,
    protectedAddress &&
      `it('lets visitors sign in first, and brings them back', async () => {
    const router = await open('/wheels/${protectedAddress}', undefined);

    expect(router.url).toBe('/wheels/sign-in?returnTo=%2Fwheels%2F${protectedAddress.replaceAll('/', '%2F')}');
  });`,
    access === 'permission' &&
      `it('does not exist for people who may not see it', async () => {
    await open('/wheels/${protectedAddress ?? anyAddress}', { id: 'demo:1', name: 'Ada Buyer', permissions: [] });

    expect((await screen.findByRole('heading')).textContent).toBe('Nothing here');
  });`,
    !domain.isAlwaysOn &&
      `it('does not exist where a market switched it off', async () => {
    await open('/wheels/${anyAddress}', { id: 'demo:1', name: 'Ada Buyer', permissions: ['${permissionFor(areaName, name)}'] }, false);

    expect((await screen.findByRole('heading')).textContent).toBe('Nothing here');
  });`,
    `it('leaves addresses it does not know to others', async () => {
    await open('/wheels/${path}/a/long/way/off', { id: 'demo:1', name: 'Ada Buyer', permissions: ['${permissionFor(areaName, name)}'] });

    expect((await screen.findByRole('heading')).textContent).toBe('Nothing here');
  });`,
  ].filter(Boolean);
  const specCode = `describe('routes of ${path}', () => {
  ${tests.join('\n\n  ')}

  /** The selector of the page each address leads to. */
  async function pagesBehind(routes: Routes): Promise<Record<string, string | undefined>> {
    const pages = routes.flatMap((route) => route.children ?? [route]);
    const loaded = await Promise.all(
      pages.map(async ({ path = '', loadComponent }) => {
        const page = (await loadComponent?.()) as Type<unknown>;
        return [path, reflectComponentType(page)?.selector];
      }),
    );
    return Object.fromEntries(loaded);
  }

  async function open(url: string, user: SessionUser | undefined, isOn = true): Promise<Router> {
    TestBed.configureTestingModule({
      providers: [
        { provide: Modules, useValue: { isOn: () => isOn } },
        provideRouter([
          {
            path: ':market/${path}',
            children: [...routes, { path: '**', component: NothingHere }],
          },
          { path: '**', component: NothingHere },
        ]),
      ],
    });
    TestBed.inject(Session).use(user);
    await RouterTestingHarness.create(url);
    return TestBed.inject(Router);
  }

  @Component({ template: '<h1>Nothing here</h1>' })
  class NothingHere {}
});
`;
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts: [
      plain('routes', code),
      spec('routes', specCode, {
        from: { reflectComponentType: '@angular/core' },
      }),
    ],
    testing: ['core/modules/util', 'core/session/util'],
  });
}
