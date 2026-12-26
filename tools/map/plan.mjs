/**
 * What the app consists of, in the words people use: `map.json`. It says what
 * nobody can read from the code, such as who may open a domain. Which libraries
 * and parts there are is up to the folders: see `tools/libraries/parts.mjs`.
 */
import { readFileSync } from 'node:fs';
import { slug } from '../libraries/names.mjs';

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');

export const map = JSON.parse(read('./map.json'));

/** `list`, or `detail: orders` for a page about one order. `list: categories` lists what is in one. By `<area>/<domain>/<page>`. */
const PAGES = JSON.parse(read('./pages.json'));

/**
 * What a page is: a `list`, a `form`, the `detail` of one thing with its id in
 * the address, or an `overview`, which needs no id. A `report` is about
 * everything, and a `report of one` about one thing.
 *
 * @param domain with its area, such as `orders/returns`
 */
export function kindOfPage(page, domain) {
  return PAGES[`${domain}/${slug(page)}`]?.split(': ')[0];
}

/** What a page needs one of, such as `orders`. Nothing for a page that stands for itself. */
export function subjectOfPage(page, domain) {
  return PAGES[`${domain}/${slug(page)}`]?.split(': ')[1];
}

/** Who can open a domain's pages: its own setting, or its area's. */
export const accessTo = (area, domain) => domain.access ?? area.access;

/** Whether a market can't switch this domain off. */
export const isAlwaysOn = (area, domain) =>
  Boolean(domain.alwaysOn ?? area.alwaysOn);

/** Which family of designs a widget belongs to, and what they are. See the file itself. */
export const families = readFamilies(read('./widget-families.txt'));

function readFamilies(text) {
  const designs = new Map();
  const widgets = new Map();
  for (const line of text.split('\n')) {
    if (line.startsWith('= ')) {
      const [name, about, list] = line.slice(2).split(': ');
      designs.set(name, { name, about, designs: list?.split(', ') ?? [] });
    } else if (/^[a-z-]+\//.test(line)) {
      const at = line.indexOf(': ');
      for (const one of line.slice(at + 2).split(', ')) {
        const [widget, family] = one.split(' = ');
        widgets.set(`${line.slice(0, at)}/${widget}`, family);
      }
    }
  }
  return { designs, widgets };
}

/** @param path such as `listing/history/ownership timeline` */
const familyOf = (path) => families.designs.get(families.widgets.get(path));

/** Where a market chooses how things look. Sellers and staff get one design. */
const FOR_VISITORS = ['discovery', 'search', 'listing', 'purchase', 'product'];

/** What a market can choose between. Empty for a widget with only one design. */
export function designsOf(area, domain, widget) {
  return (
    domain.designs?.[widget] ??
    (FOR_VISITORS.includes(area.name)
      ? (familyOf(`${area.name}/${domain.name}/${widget}`)?.designs ?? [])
      : [])
  );
}

/** Everything wrong with the plan, as readable sentences. */
export function findProblems() {
  const problems = [];
  const domainAt = (path) => {
    const [area, domain] = path.split('/');
    const found = map.areas.find(({ name }) => name === area);
    return found?.domains.find(({ name }) => name === domain);
  };

  for (const path of families.widgets.keys()) {
    if (!domainAt(path)?.widgets.includes(path.split('/')[2]))
      problems.push(`widget-families.txt names ${path}, which doesn't exist`);
  }
  for (const area of map.areas) {
    for (const domain of area.domains) {
      const name = `${area.name}/${domain.name}`;
      if (
        !['anyone', 'signed-in', 'permission'].includes(accessTo(area, domain))
      )
        problems.push(`${name} doesn't say who can open it`);
      for (const widget of domain.widgets) {
        const path = `${name}/${widget}`;
        if (domain.designs?.[widget] && familyOf(path))
          problems.push(`${path} has designs of its own and a family`);
        if (designsOf(area, domain, widget).length === 1)
          problems.push(
            `${path} has one design, so there is nothing to choose`,
          );
      }
      for (const widget of Object.keys(domain.designs ?? {})) {
        if (!domain.widgets.includes(widget))
          problems.push(`${name} has no "${widget}"`);
      }
      for (const page of domain.pages) {
        if (!kindOfPage(page, name))
          problems.push(`pages.json doesn't say what ${name}/${slug(page)} is`);
      }
      for (const page of domain.signedInPages ?? []) {
        if (!domain.pages.includes(page))
          problems.push(`${name} has no page "${page}"`);
      }
      for (const used of domain.uses) {
        const other = area.domains.find((one) => one.name === used);
        if (!other) problems.push(`${name} uses ${used}, which doesn't exist`);
        else if (isAlwaysOn(area, domain) && !isAlwaysOn(area, other))
          problems.push(`${name} is always on, but ${used} can be off`);
      }
    }
  }
  for (const { via, name, from, to } of map.links) {
    for (const end of [from, to]) {
      if (!domainAt(end))
        problems.push(`The ${via} "${name}" names ${end}, which doesn't exist`);
    }
    if (via === 'widget' && !domainAt(from)?.widgets.includes(name))
      problems.push(`${from} has no widget "${name}"`);
  }
  return problems;
}
