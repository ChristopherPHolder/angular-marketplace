/** `<area>/<domain>/feature-<page>`: one file per part of a page. */
import { permissionFor } from '../names.mjs';
import { component, library, spec } from './code.mjs';
import { domainOf } from './domain.mjs';
import { detailParts } from './page-detail.mjs';
import { formParts } from './page-form.mjs';
import { listParts } from './page-list.mjs';
import { overviewParts } from './page-overview.mjs';

const KINDS = {
  list: listParts,
  form: formParts,
  detail: detailParts,
  overview: overviewParts,
};

export function pageFiles(at) {
  const domain = domainOf(at.domain);
  const page = domain.pages.find(({ slug }) => slug === at.name);
  const all = KINDS[page.kind]({ domain, page });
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
      `${domain.path}/testing`,
      'core/api/testing',
      'core/forms/testing',
      'core/actions/testing',
      'core/reporting/testing',
      ...domain.entities.flatMap(({ name }) => [`entities/${name}/testing`, `entities/${name}/data-access`]),
      ...domain.uses.map((used) => `${domain.areaName}/${used}/data-access`),
    ],
  });
}

export const titleOf = (page) => page.name[0].toUpperCase() + page.name.slice(1);
export const text = (value) => `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
/** Text inside a template: `{{ 'It’s' | text }}`, without escapes. */
export const said = (value) => `{{ ${text(value.replaceAll("'", '’'))} | text }}`;

/** The frame every page has, with room for widgets around it. */
export const framed = (page, content, context = '') => `<core-page-layout page="${page.configName}"${context ? ` [context]="${context}"` : ''}>
  <ng-template coreSlot="main">
    ${content}
  </ng-template>
</core-page-layout>`;

export const headingOf = (page, level = 1) => `<header class="intro">
  <h${level}>${said(titleOf(page))}</h${level}>
  <p>${said(page.intro)}</p>
</header>`;
export const HEADING_STYLES = `.intro { display: grid; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 6); }
h1, .intro p { margin: 0; }
h1 { font-family: var(--font-heading); font-size: clamp(1.5rem, 1.2rem + 1.6vw, 2.25rem); line-height: 1.15; }
.intro p { max-inline-size: 65ch; color: var(--color-text-muted); }`;

/** Whether search engines may show it. */
export const isPrivate = ({ access }) => access !== 'anyone';

export const describePage = (domain, page) => `inject(Seo).describe({
      title: ${JSON.stringify(titleOf(page))},
      description: ${JSON.stringify(page.intro)},${isPrivate(domain) ? '\n      isPrivate: true,' : ''}
    });`;

/** People who may look, but not touch, see no buttons. */
export const mayManage = (domain) =>
  domain.access === 'permission'
    ? `  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() => this.permissions.can('${permissionFor(domain.areaName, domain.name, 'manage')}'));`
    : '';

export { component, spec };

/** The id in the address, known before anything loads, so what the server sent along fits. */
export const ID_FROM_ADDRESS = `private readonly params = toSignal(inject(ActivatedRoute).params, { requireSync: true });
  /** From the address. */
  protected readonly id = computed((): string => this.params()['id']);`;
