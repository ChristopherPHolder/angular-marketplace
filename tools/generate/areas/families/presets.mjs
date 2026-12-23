/**
 * Widgets that need no code of their own: `records/explorer/record-list` and
 * `records/explorer/record-breakdown` with other options.
 */
import { entityOf } from '../about.mjs';
import { arrangementOf } from '../arranged.mjs';
import { detailPathFor, domainOf, sideOf } from '../domain.mjs';

/** What a description may say. With anything else, the widget does more than the shared one. */
const LIST = [
  ...['entity', 'doc', 'title', 'empty', 'whenEmpty', 'count', 'as'],
  ...['sort', 'filters', 'mine', 'with', 'tests'],
];
const BREAKDOWN = [
  ...['entity', 'doc', 'title', 'empty', 'whenEmpty'],
  ...['by', 'sum', 'part', 'value', 'with'],
];

/** Whether the shared widget can do all of it. */
const isUsual = (at, say, names) =>
  Object.entries(say).every(
    ([name, value]) => value === undefined || names.includes(name),
  ) &&
  // Listings have cards and arrangements of their own.
  say.entity !== 'listing' &&
  // A list for one side of a sale asks the store of its domain.
  !sideOf(at.area, entityOf(say.entity)) &&
  !(at.designs?.length > 1);

/** `status: 'paid'` → what it says. Nothing when it takes code to know. */
function valuesOf(filters = '') {
  try {
    return new Function(`return { ${filters} }`)();
  } catch {
    return undefined;
  }
}

/** What both have in common, without what nobody said. */
function preset(at, say, like, options) {
  const all = {
    kind: say.entity,
    title: say.title,
    empty: say.empty,
    ...options,
    whenEmpty:
      say.whenEmpty ??
      (domainOf(at.domain).access === 'anyone' ? 'hide' : 'say'),
  };
  return {
    like: `records/explorer/${like}`,
    options: Object.fromEntries(
      Object.entries(all).filter(([, value]) => value !== undefined),
    ),
  };
}

/** @param say what `collection()` gets, with the name of a field in `mine` */
export function listPreset(at, say) {
  const as = at.designs?.[0] ?? say.as ?? 'grid';
  const look = as === 'table' ? as : arrangementOf(as);
  const filters = valuesOf(say.filters);
  if (!isUsual(at, say, LIST) || !look || !filters) return undefined;
  const entity = entityOf(say.entity);
  return preset(at, say, 'record-list', {
    as: look,
    count: say.count,
    sort: say.sort,
    filters: Object.entries(filters).map(([name, value]) => ({
      name,
      value: String(value),
    })),
    mine: say.mine,
    link: detailPathFor(domainOf(at.domain), entity),
  });
}

/** @param say what `tally()` gets, with the names of fields in `by` and `sum` */
export function breakdownPreset(at, say) {
  if (!isUsual(at, say, BREAKDOWN)) return undefined;
  const { by, sum, part, value } = say;
  return preset(at, say, 'record-breakdown', {
    ...{ by, sum, partLabel: part, valueLabel: value },
  });
}
