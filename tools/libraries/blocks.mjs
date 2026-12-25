/** What the studio can build a market from: names and words, no code. */
import {
  accessTo,
  designsOf,
  isAlwaysOn,
  kindOfPage,
  map,
  subjectOfPage,
} from '../map/plan.mjs';
import { pascal, sentence, slug } from './names.mjs';

const STAFF = ['studio', 'analytics', 'operations', 'platform'];

/**
 * @param exportsOf (path) → the names somebody can import, none while a library is empty
 * @param standardOf (interaction) → what happens when a market doesn't choose
 * @param sharedBy (path) → what a widget shares with others on its page
 * @param presetIn (area, domain, widget) → `{ like }` for one that is another widget with options
 */
export function studioBlocks({ exportsOf, standardOf, sharedBy, presetIn }) {
  const domains = map.areas.flatMap((area) =>
    area.domains
      .filter(
        ({ name }) => exportsOf(`${area.name}/${name}/feature-shell`).size,
      )
      .map((domain) => ({ area, domain, path: `${area.name}/${domain.name}` })),
  );
  return {
    modules: domains
      .filter(({ area }) => !STAFF.includes(area.name))
      .map(({ area, domain, path }) => ({
        name: path,
        label: sentence(domain.name),
        area: area.name,
        about: domain.purpose ?? `${area.purpose}.`,
        uses: domain.uses.map((used) => `${area.name}/${used}`),
        isAlwaysOn: isAlwaysOn(area, domain),
      })),
    pages: domains.flatMap(({ area, domain, path }) =>
      domain.pages.map((page) => pageBlock(area, domain, path, page)),
    ),
    layouts: map.layouts.flatMap(({ kind, options }) =>
      options
        .filter((option) => exportsOf(`layouts/${kind}/${slug(option)}`).size)
        .map((option) => ({
          kind,
          name: slug(option),
          label: sentence(option),
        })),
    ),
    widgets: map.areas.flatMap((area) =>
      area.domains.flatMap((domain) =>
        domain.widgets
          .filter(
            (widget) =>
              presetIn(area, domain, widget) ??
              exportsOf(
                `${area.name}/${domain.name}/widget-${slug(widget)}`,
              ).has(`${pascal(widget)}Widget`),
          )
          .map((widget) => {
            const like = presetIn(area, domain, widget)?.like;
            const onPage = sharedBy(
              `${area.name}/${domain.name}/widget-${slug(widget)}`,
            );
            return {
              name: `${area.name}/${domain.name}/${slug(widget)}`,
              label: sentence(widget),
              module: `${area.name}/${domain.name}`,
              // What a preset looks like is one of the options it has.
              designs: like ? [] : designsOf(area, domain, widget).map(slug),
              isForStaff: STAFF.includes(area.name),
              ...(onPage && { onPage }),
              ...(like && { like }),
            };
          }),
      ),
    ),
    interactions: map.interactions.map(({ name, options }) => ({
      name: slug(name),
      label: sentence(name),
      choices: options.map((option) => ({
        value: slug(option),
        label: sentence(option),
      })),
      standard: standardOf(slug(name)) ?? slug(options[0]),
    })),
    topics: [
      ...new Set(
        map.links.filter(({ via }) => via === 'topic').map(({ name }) => name),
      ),
    ].map((name) => ({ name, label: sentence(name.replace('.', ': ')) })),
    fieldTypes: map.fields.types.map((type) => ({
      value: slug(type),
      label: sentence(type),
    })),
  };
}

/** A market opens with its landing page, so nothing more is in the address. */
const addressOf = (path) => (path === 'discovery/landing' ? '' : path);

function pageBlock(area, domain, path, page) {
  const isFirst = page === domain.pages[0];
  const about = subjectOfPage(page, path);
  return {
    name: `${path}/${slug(page)}`,
    label: sentence(page),
    module: path,
    path: isFirst ? addressOf(path) : `${path}/${slug(page)}`,
    ...(about && { about }),
    kind: templateFor(area, path, kindOfPage(page, path)),
    isForStaff:
      accessTo(area, domain) === 'permission' && STAFF.includes(area.name),
  };
}

/** Any template works on any page. This is the kind that was made for it. */
function templateFor(area, path, kind) {
  if (
    STAFF.includes(area.name) ||
    ['selling', 'insights', 'earnings', 'advertising'].includes(area.name)
  ) {
    return 'workspace';
  }
  if (['account', 'orders', 'communication'].includes(area.name))
    return 'personal';
  if (path === 'purchase/checkout') return 'checkout';
  return (
    { list: 'results', detail: 'details', form: 'checkout' }[kind] ?? 'landing'
  );
}
