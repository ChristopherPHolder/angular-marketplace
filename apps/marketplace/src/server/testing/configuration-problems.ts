import {
  Condition,
  MarketConfiguration,
  NavigationItem,
  OF_THE_LISTING,
  Slots,
  placementsIn,
  sectionsIn,
} from '@marketplace/core/configuration/util';
import { missingOnPage } from '@marketplace/core/layout/util';
import {
  findContrastProblems,
  readTheme,
} from '@marketplace/core/theming/util';
import { blocks } from './built-blocks';
import { readPlan } from './plan';

const builtWidget = (widget: string) =>
  blocks.widgets.find(({ name }) => name === widget);

/** Everything a configuration names that isn't in the plan, one line each. */
export function problemsOf(configuration: MarketConfiguration) {
  const plan = readPlan();
  const problems: string[] = [];
  const check = (what: string, name: string, known: readonly string[]) => {
    if (!known.includes(name)) problems.push(`${what} "${name}" doesn't exist`);
  };
  const checkCondition = ({ listingTypes = [] }: Condition = {}) => {
    for (const type of listingTypes)
      check('Kind of listing', type, Object.keys(configuration.catalog));
  };
  const checkLink = (what: string, path: string) => {
    if (/^https?:/.test(path)) return;
    // The first page of a domain is at the address of the domain itself. What
    // stands after it, such as `?f.kind=Boats` or an id, is for the page to read.
    const [page] = path.split('?');
    const isPage =
      [...plan.pages, ...plan.modules, ''].includes(page) ||
      plan.pages.some((name) => page.startsWith(`${name}/`));
    if (!isPage) problems.push(`${what} "${path}" leads nowhere`);
  };
  const checkMenu = (items: readonly NavigationItem[]) => {
    for (const { path, module, children = [] } of items) {
      checkLink('Menu item', path);
      if (module) check('Module', module, plan.modules);
      checkMenu(children);
    }
  };
  const checkSlots = (slots: Slots) => {
    for (const { arrange, when, look } of sectionsIn(slots)) {
      if (look?.link) checkLink('Link of a section', look.link.path);
      checkCondition(when);
      if (arrange === OF_THE_LISTING) continue;
      check('Arrangement', arrange, plan.layouts('arrangement'));
    }
    for (const { widget, design, when } of placementsIn(slots)) {
      checkCondition(when);
      check('Widget', widget, plan.widgets);
      // Nobody knows yet what one looks like that isn't built.
      const built = builtWidget(widget);
      if (built && design)
        check(`Design of ${widget}`, design, built.designs ?? []);
    }
    const missing = missingOnPage(slots, (name) => builtWidget(name)?.onPage);
    for (const { widget, key, isNeeded } of missing) {
      if (isNeeded) problems.push(`Nothing shares ${key} with ${widget}`);
    }
  };

  check('Frame', configuration.frame, plan.layouts('frame'));
  for (const [name, page] of Object.entries(configuration.pages)) {
    check('Page', name, plan.pages);
    // `personal/tabs` says which kind it means, `two-columns` leaves it to the page.
    const [template, kind = kindOf(name)] = page.template.split('/').reverse();
    if (template) check(`Template of ${name}`, template, plan.layouts(kind));
    checkSlots(page.slots);
  }
  for (const [name, choice] of Object.entries(configuration.interactions)) {
    check(`Choice for ${name}`, choice, plan.choices(name));
  }
  for (const { topic } of configuration.notifications) {
    check('Topic', topic, plan.topics);
  }
  const types = Object.values(configuration.catalog);
  for (const { label, attributes, slots = {} } of types) {
    checkSlots(slots);
    for (const { type } of attributes) check('Field', type, plan.fields);
    const names = attributes.map(({ name }) => name);
    if (new Set(names).size < names.length) {
      problems.push(`${label} asks something twice`);
    }
  }
  checkMenu(configuration.navigation);
  const { header, footer } = configuration.identity ?? {};
  if (header?.action) checkLink('The button on top', header.action.path);
  for (const { path } of (footer?.columns ?? []).flatMap(({ links }) => links))
    checkLink('Link at the end', path);
  if (footer?.widgets) {
    checkSlots({ footer: [{ arrange: 'stack', widgets: footer.widgets }] });
  }
  for (const { to } of configuration.addresses?.redirects ?? []) {
    checkLink('Redirect to', to);
  }
  for (const name of readTheme(configuration.theme).rejected) {
    problems.push(`Theme can't use ${name}`);
  }
  const pale = findContrastProblems(configuration.theme);
  for (const { color, on, contrast } of pale) {
    problems.push(`${color} on ${on} has only ${contrast.toFixed(1)}`);
  }
  return problems;
}

/** Which page templates fit a page. */
export function kindOf(page: string): string {
  return blocks.pages.find(({ name }) => name === page)?.kind ?? 'details';
}
