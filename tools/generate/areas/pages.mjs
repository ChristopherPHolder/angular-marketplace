/** `<area>/<domain>/feature-<page>`: one file per part of a page. */
import { permissionFor } from '../names.mjs';
import { component, library, spec } from './code.mjs';
import { domainOf } from './domain.mjs';
import { detailParts } from './page-detail.mjs';
import { formParts } from './page-form.mjs';
import { listParts } from './page-list.mjs';
import { overviewParts } from './page-overview.mjs';
import { titleOf } from './titles.mjs';

const KINDS = {
  list: listParts,
  form: formParts,
  detail: detailParts,
  overview: overviewParts,
};

export function pageFiles(at) {
  const domain = domainOf(at.domain);
  const page = domain.pages.find(({ slug }) => slug === at.name);
  if (page.isByHand) return undefined;
  const all = KINDS[page.kind]({
    // Lists offer their steps for several at once, which not everybody needs.
    domain:
      page.kind === 'list' && !domain.canChooseSeveral
        ? { ...domain, verbs: [] }
        : domain,
    page,
  });
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts: all.map((part) =>
      part.kind === 'spec' || part.name === page.className
        ? part
        : { ...part, isPrivate: true },
    ),
    testing: [
      // A market of the platform, before the configuration of the market one is on.
      ...(domain.entities.some(({ name }) => name === 'market')
        ? ['entities/market/testing']
        : []),
      `${domain.path}/testing`,
      // A domain without fakes of its own is tested with those of another.
      ...(domain.planned.testedWith
        ? [`${domain.areaName}/${domain.planned.testedWith}/testing`]
        : []),
      // Its `marketMother` is about markets, unlike the one of the configuration.
      ...(domain.entities.some(({ name }) => name === 'market')
        ? ['entities/market/testing']
        : []),
      'core/api/testing',
      'core/forms/testing',
      'core/actions/testing',
      'core/reporting/testing',
      'core/configuration/testing',
      'core/catalog/testing',
      'core/search/testing',
      ...domain.entities.flatMap(({ name }) => [
        `entities/${name}/testing`,
        `entities/${name}/data-access`,
      ]),
      ...domain.uses.map((used) => `${domain.areaName}/${used}/data-access`),
    ],
  });
}

export const text = (value) =>
  `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
/** Text inside a template: `{{ 'It’s' | text }}`, without escapes. */
export const said = (value) =>
  `{{ ${text(value.replaceAll("'", '’'))} | text }}`;

/** The frame every page has, with room for widgets around it. */
export const framed = (page, content, context = '') => {
  // A hero a market chose has the title of its first page in it.
  const title = page.configName === LANDING ? headingOf(page) : '';
  return `<core-page-layout page="${page.configName}"${context ? ` [context]="${context}"` : ''}>
  ${title ? `<ng-template coreSlot="hero" use="default">${title}</ng-template>` : ''}
  <ng-template coreSlot="main">
    ${title ? content.replace(title, '') : content}
  </ng-template>
</core-page-layout>`;
};

/** A form comes last, so what a market places on the page is above it. */
export const framedForm = (page, content, context = '') =>
  framed(page, headingOf(page), context).replace(
    '</core-page-layout>',
    `  <ng-template coreSlot="main" use="last">
    ${content}
  </ng-template>
</core-page-layout>`,
  );

export const headingOf = (page) =>
  page.configName === LANDING
    ? `<core-page-heading [heading]="market().name" intro="${inAttribute(page.intro)}" />`
    : `<core-page-heading heading="${inAttribute(titleOf(page))}" intro="${inAttribute(page.intro)}" />`;
/** Texts in attributes go through the texts of the market inside the component. */
const inAttribute = (words) => words.replaceAll("'", '’').replaceAll('"', '”');

/** The first page of a market has its name. */
export const LANDING = 'discovery/landing/landing';

/** Whether search engines may show it. */
export const isPrivate = ({ access }) => access !== 'anyone';

export const describePage = (domain, page) => `describePage(() => ({
      title: ${page.configName === LANDING ? 'this.market().name' : JSON.stringify(titleOf(page))},
      description: ${JSON.stringify(page.intro.replaceAll("'", '’'))},${isPrivate(domain) ? '\n      isPrivate: true,' : ''}
    }));`;

/** People who may look, but not touch, see no buttons. */
export const mayManage = (domain) =>
  domain.access === 'permission'
    ? `  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() => this.permissions.can('${permissionFor(domain.areaName, domain.name, 'manage')}'));`
    : '';

export { component, spec, titleOf };
