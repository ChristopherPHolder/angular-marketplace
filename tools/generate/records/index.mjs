/** Writes `libs/records`: see `groups.mjs`. */
import { readFileSync } from 'node:fs';
import { entityOf } from '../entities.mjs';
import { pascal, permissionFor, slug } from '../names.mjs';
import { GROUPS } from './groups.mjs';

const root = new URL('../../../libs/', import.meta.url);
const HOW_IT_APPEARS = [
  'label',
  'highlight',
  'card',
  'tile',
  'header',
  'summary',
  'sponsored-card',
];

const constant = (name) => name.replaceAll('-', '_').toUpperCase();
const quote = (text) => `'${text.replaceAll("'", '’')}'`;
const lower = (text) => text[0].toLowerCase() + text.slice(1);

function about(name) {
  const entity = entityOf(name);
  const ui = new URL(`entities/${name}/ui/src/`, root);
  const index = readFileSync(new URL('index.ts', ui), 'utf8');
  const has = (view) => index.includes(`/${name}-${view}/`);
  const source = (view) =>
    has(view)
      ? readFileSync(
          new URL(`lib/${name}-${view}/${name}-${view}.ts`, ui),
          'utf8',
        )
      : '';
  return {
    name,
    has,
    Type: entity.typeName,
    Item: pascal(name),
    item: entity.propertyName,
    many: entity.plural.replace(/-(\w)/g, (_, letter) => letter.toUpperCase()),
    slug: slug(entity.plural),
    record: `${name}-record`,
    label: entity.label,
    labelMany: entity.labelMany,
    words: lower(entity.labelMany),
    sort: entity.sort,
    hasStatus: Boolean(entity.statuses?.length),
    moves: source('ways').includes('moved = output'),
    saves: source('inspector').includes('saved = output'),
  };
}

const component =
  ({ selector, imports, body, className, note }) =>
  ({ modules, template, styles }) => ({
    ts: `${modules}

/** ${note} */
@Component({
  selector: '${selector}',
  imports: [${imports.sort().join(', ')}],
  templateUrl: './${selector.replace('records-', '')}.html',
  styleUrl: './${selector.replace('records-', '')}.scss',
})
export class ${className} {
  ${body}
}
`,
    html: template,
    scss: styles,
  });

function listPage(domain, one, siblings) {
  const { Item, many, item, name } = one;
  const address = `records/${domain}/${one.slug}`;
  const usual = one.has('row') ? 'row' : one.has('card') ? 'card' : undefined;
  const Usual = usual && `${Item}${pascal(usual)}`;
  const Loader = `${Item}Loader`;
  const imports = [
    'ErrorMessage',
    'ListEmpty',
    'ListPages',
    'ListToolbar',
    'LoadingState',
    'MarketLink',
    'PageHeading',
    'PageLayout',
    'Slot',
    'TextPipe',
    `${Item}Ways`,
    Usual ?? `${Item}TitlePipe`,
    ...(one.hasStatus ? ['ListFilters'] : []),
    ...(one.moves ? ['Alert'] : []),
  ];
  const tables = [
    'ListEmpty',
    'ListPages',
    'ListToolbar',
    ...(one.hasStatus ? ['ListFilters'] : []),
  ];
  return component({
    selector: `records-${one.slug}-page`,
    className: `${pascal(one.slug)}Page`,
    note: `Every record of this kind: ${one.words}.`,
    imports,
    body: `${
      one.moves
        ? `private readonly repository = inject(${Item}Repository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() => this.permissions.can('${permissionFor('records', domain, 'manage')}'));
  protected readonly work = new Attempt('That didn’t work for all of them. Try again in a moment.');
  `
        : ''
    }protected readonly address = injectListAddress({ sort: '${one.sort}', filters: [${one.hasStatus ? "'status'" : ''}] });
  protected readonly list = inject(${Loader}).list(this.address.request);
  protected readonly orders = [{ value: '${one.sort}', label: 'Usual order' }];
  ${one.hasStatus ? `protected readonly fields = [{ name: 'status', label: 'Status', options: ${constant(name)}_STATUSES, isMain: true }];` : ''}

  constructor() {
    describePage(() => ({ title: ${quote(one.labelMany)}, description: ${quote(`Every record of this kind: ${one.words}.`)}, isPrivate: true }));
  }${
    one.moves
      ? `

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() => Promise.all(ids.map((id) => this.repository.change(id, { status } as Partial<${one.Type}Draft>))));
    this.list.reload();
  }`
      : ''
  }`,
  })({
    modules: `import { Component, ${one.moves ? 'computed, ' : ''}inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
${
  one.moves
    ? `import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
`
    : ''
}import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ${tables.sort().join(', ')} } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ${[Loader, ...(one.moves ? [`${Item}Repository`] : [])].join(', ')} } from '@marketplace/entities/${name}/data-access';
${
  one.hasStatus || one.moves
    ? `import { ${[...(one.hasStatus ? [`${constant(name)}_STATUSES`] : []), ...(one.moves ? [`${one.Type}Draft`] : [])].join(', ')} } from '@marketplace/entities/${name}/model';
`
    : ''
}import { ${[`${Item}Ways`, Usual ?? `${Item}TitlePipe`].join(', ')} } from '@marketplace/entities/${name}/ui';`,
    template: `<core-page-layout page="${address}">
  <ng-template coreSlot="main">
    <core-page-heading heading="${one.labelMany}" intro="Every record of this kind: ${one.words}." />
    <nav [attr.aria-label]="'Other records' | text">
      ${siblings.map((other) => `<a coreMarketLink="records/${domain}/${other.slug}">{{ ${quote(other.labelMany)} | text }}</a>`).join('\n      ')}
    </nav>
    <core-list-toolbar
      searchLabel="Search in ${one.words}"
      [orders]="orders"
      [text]="address.text()"
      [sort]="address.sort()"
      [total]="list.hasValue() ? list.value().total : undefined"
      (textChange)="address.show({ text: $event })"
      (sortChange)="address.show({ sort: $event })"
    />
    ${one.hasStatus ? `<core-list-filters [fields]="fields" [filters]="address.filters()" (filtersChange)="address.show($event)" />` : ''}
    @if (list.hasValue()) {
      @let found = list.value();
      @if (found.items.length) {
        ${
          one.moves
            ? `@if (work.problem(); as problem) {
          <ds-alert tone="danger">{{ problem | text }}</ds-alert>
        }`
            : ''
        }
        <entity-${name}-ways [${many}]="found.items" link="${address}"${one.moves ? ' [editable]="canManage()" (moved)="move($event.ids, $event.status)"' : ''}>
          <ul>
            @for (one of found.items; track one.id) {
              <li>
                ${usual ? `<entity-${name}-${usual} [${item}]="one" [link]="'${address}/' + one.id" />` : `<a [coreMarketLink]="'${address}/' + one.id">{{ one | ${item}Title }}</a>`}
              </li>
            }
          </ul>
        </entity-${name}-ways>
        <core-list-pages [count]="address.pageCount(found.total)" [page]="address.page()" (pageChange)="address.show({ page: $event })" />
      } @else {
        <core-list-empty
          heading="Nothing here yet"
          hint="Records show up here by themselves."
          [isNarrowed]="address.isNarrowed()"
          (cleared)="address.clear()"
        />
      }
    } @else if (list.error()) {
      <core-error-message message="We couldn’t load the records" (retry)="list.reload()" />
    } @else {
      <ds-loading-state like="row" [count]="6" [label]="'Loading' | text" />
    }
  </ng-template>
</core-page-layout>
`,
    styles: `nav { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 3); }
a { color: var(--color-primary); }
ul { display: grid; gap: calc(var(--space) * 2); margin: 0; padding: 0; list-style: none; }
`,
  });
}

function recordPage(domain, one) {
  const { Item, item, name } = one;
  const address = `records/${domain}/${one.slug}`;
  const views = HOW_IT_APPEARS.filter(one.has);
  const Views = views.map((view) => `${Item}${pascal(view)}`);
  const imports = [
    'ErrorMessage',
    'LoadingState',
    'MarketLink',
    'PageHeading',
    'PageLayout',
    'Slot',
    'TextPipe',
    `${Item}Inspector`,
    `${Item}TitlePipe`,
    ...Views,
    ...(one.saves ? ['Alert'] : []),
  ];
  return component({
    selector: `records-${one.record}-page`,
    className: `${pascal(one.record)}Page`,
    note: `One record: ${lower(one.label)}, the way it looks across the market.`,
    imports,
    body: `private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  ${
    one.saves
      ? `private readonly repository = inject(${Item}Repository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() => this.permissions.can('${permissionFor('records', domain, 'manage')}'));
  protected readonly work = new Attempt('That wasn’t saved. Try again in a moment.');
  `
      : ''
  }protected readonly record = inject(${Item}Loader).one(() => this.id());

  constructor() {
    describePage(() => ({ title: ${quote(one.label)}, description: ${quote(`One record: ${lower(one.label)}.`)}, isPrivate: true }));
  }${
    one.saves
      ? `

  protected async save(changes: Partial<${one.Type}>): Promise<void> {
    await this.work.run(() => this.repository.change(this.id(), changes as Partial<${one.Type}Draft>));
    this.record.reload();
  }`
      : ''
  }`,
  })({
    modules: `import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
${
  one.saves
    ? `import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
`
    : ''
}import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ${[`${Item}Loader`, ...(one.saves ? [`${Item}Repository`] : [])].join(', ')} } from '@marketplace/entities/${name}/data-access';
${
  one.saves
    ? `import { ${one.Type}, ${one.Type}Draft } from '@marketplace/entities/${name}/model';
`
    : ''
}import { ${[`${Item}Inspector`, `${Item}TitlePipe`, ...Views].sort().join(', ')} } from '@marketplace/entities/${name}/ui';`,
    template: `<core-page-layout page="records/${domain}/${one.record}">
  <ng-template coreSlot="main">
    <a coreMarketLink="${address}">{{ ${quote(one.labelMany)} | text }}</a>
    @if (record.hasValue() && record.value(); as shown) {
      <core-page-heading [heading]="shown | ${item}Title" intro="${one.label}" />
      ${
        one.saves
          ? `@if (work.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }`
          : ''
      }
      <entity-${name}-inspector [${item}]="shown"${one.saves ? ' [editable]="canManage()" (saved)="save($event)"' : ''} />
      <h2>{{ 'How it appears' | text }}</h2>
      <div>
        ${views.map((view) => `<entity-${name}-${view} [${item}]="shown" />`).join('\n        ')}
      </div>
    } @else if (record.error()) {
      <core-error-message message="We couldn’t load this record" (retry)="record.reload()" />
    } @else {
      <ds-loading-state like="row" [count]="3" [label]="'Loading' | text" />
    }
  </ng-template>
</core-page-layout>
`,
    styles: `a { color: var(--color-primary); }
h2 { font: 600 1.125rem / 1.3 var(--font-heading); }
div { display: grid; grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr)); align-items: start; gap: calc(var(--space) * 3); }
`,
  });
}

function routes(domain, all) {
  const permission = permissionFor('records', domain);
  const load = (page) =>
    `(await import('@marketplace/records/${domain}/feature-${page}')).${pascal(page)}Page`;
  const route = (path, page, title) => `{
        path: '${path}',
        title: ${quote(title)},
        resolve: { page: pageLayout('records/${domain}/${page}') },
        loadComponent: async () => ${load(page)},
      }`;
  return `import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * ${GROUPS[domain][0]}: the records of the market.
 * Only for people with \`${permission}\`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('${permission}')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: '${all[0].slug}' },
      ${all.flatMap((one) => [route(one.slug, one.slug, one.labelMany), route(`${one.slug}/:id`, one.record, one.label)]).join(',\n      ')},
    ],
  },
];
`;
}

const pageSpec = (
  one,
  page,
  isRecord,
) => `import { TestBed } from '@angular/core/testing';
${isRecord ? "import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';" : "import { provideRouter } from '@angular/router';"}
import { screen } from '@testing-library/dom';
${isRecord ? "import { of } from 'rxjs';\n" : ''}import { provideNoLayouts } from '@marketplace/core/layout/testing';\nimport { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ${one.item}Title } from '@marketplace/entities/${one.name}/model';
import { ${one.item}Mother, provide${one.Type}RepositoryFake, ${one.Type}RepositoryFake } from '@marketplace/entities/${one.name}/testing';
import { ${pascal(page)}Page } from './${page}-page';

describe(${pascal(page)}Page, () => {
  it('shows ${isRecord ? 'the record of the address' : 'what there is'}', async () => {
    const one = ${one.item}Mother.build();
    TestBed.configureTestingModule({ providers: [provide${one.Type}RepositoryFake(), provideNoLayouts(), provideWidgetRegistryFake(), provideRouter([])${isRecord ? ', { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id: one.id })) } }' : ''}] });
    TestBed.inject(${one.Type}RepositoryFake).set${one.Item === 'Person' ? 'Users' : pascal(entityOf(one.name).plural)}([one]);
    TestBed.createComponent(${pascal(page)}Page);

    expect((await screen.findAllByText(${one.item}Title(one))).length).toBeGreaterThan(0);
  });
});
`;

const routesSpec = (domain, all) => `import { routes } from './routes';

describe('routes of records/${domain}', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      ${all.flatMap((one) => [`'${one.slug}'`, `'${one.slug}/:id'`]).join(',\n      ')},
    ]);
  });
});
`;

/** @returns paths in `src` → code */
export function filesFor({ path }) {
  const [, domain, kind] = path.split('/');
  if (!kind) return undefined;
  const all = GROUPS[domain][1].split(' ').map(about);
  if (kind === 'feature-shell') {
    return {
      'index.ts': "export * from './lib/routes';\n",
      'lib/routes.ts': routes(domain, all),
      'lib/routes.spec.ts': routesSpec(domain, all),
    };
  }
  const page = kind.replace('feature-', '');
  const listed = all.find((one) => one.slug === page);
  const one = listed ?? all.find((each) => each.record === page);
  const code = listed
    ? listPage(
        domain,
        one,
        all.filter((other) => other !== one),
      )
    : recordPage(domain, one);
  const file = `lib/${page}-page/${page}-page`;
  return {
    'index.ts': `export * from './${file}';\n`,
    [`${file}.ts`]: code.ts,
    [`${file}.html`]: code.html,
    [`${file}.scss`]: code.scss,
    [`${file}.spec.ts`]: pageSpec(one, page, !listed),
  };
}
