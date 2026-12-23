/** What the generators of an area ask about a domain, in one place. */
import {
  accessTo,
  familyOf,
  isAlwaysOn,
  kindOfPage,
  map,
  needsAnId,
} from '../../map/libraries.mjs';
import { entityOf } from './about.mjs';
import { pascal, slug } from '../names.mjs';
import { DOMAINS } from './content.mjs';
import { symbolsOf } from './symbols.mjs';

const known = new Map();
const ON_SHOW = [
  'listing',
  'seller',
  'guide',
  'review',
  'question',
  'collection',
  'category',
  'promotion',
  'media-asset',
];

/** On which side of a sale the people of an area stand. The others see both. */
const SIDES = {
  purchase: 'buying',
  orders: 'buying',
  selling: 'selling',
  insights: 'selling',
  earnings: 'selling',
};
/** What has a buyer and a seller, so a list of it asks for one side. */
const TRADED = [
  'listing',
  'order',
  'shipment',
  'payment',
  'payout',
  'invoice',
  'claim',
  'offer',
  'review',
  'campaign',
  'seller',
];
/** Records of what happened. People move them on, but nobody deletes one. */
const RECORDS = ['order', 'shipment', 'payment', 'payout', 'invoice', 'claim'];

/** `buying` or `selling`, for lists of what belongs to whoever is asking. */
export const sideOf = (areaName, { name }) =>
  TRADED.includes(name) &&
  // What somebody may buy belongs to others.
  !(areaName === 'purchase' && ['listing', 'seller', 'review'].includes(name))
    ? SIDES[areaName]
    : undefined;

export function domainOf(path) {
  if (!known.has(path)) known.set(path, readDomain(path));
  return known.get(path);
}

function readDomain(path) {
  const [areaName, name] = path.split('/');
  const area = map.areas.find((one) => one.name === areaName);
  const planned = area.domains.find((one) => one.name === name);
  const content = DOMAINS.get(path) ?? { verbs: [], pages: new Map() };
  // Prices come with listings: nobody keeps them on their own.
  if (!planned) throw new Error(`No domain ${path} in the plan`);
  const entities = planned.entities
    .filter((one) => one !== 'price')
    .map(entityOf);
  const main = content.entity ? entityOf(content.entity) : undefined;
  const links = (via, side) =>
    map.links.filter((link) => link.via === via && link[side] === path);
  /** It stands at the domain's own address, also where all pages are by hand. */
  const [first = slug(planned.pages[0] ?? '')] = content.pages.keys();
  const pages = planned.pages.map((page) => pageOf(path, page, content, first));
  const access = accessTo(area, planned);
  /** Everybody looks at these here. Whoever owns them works on them elsewhere. */
  const isOnShow = access === 'anyone' && ON_SHOW.includes(content.entity);
  return {
    path,
    area,
    areaName,
    name,
    planned,
    entities,
    /** What most of it is about. */
    main: main && entities.includes(main) ? main : undefined,
    others: entities.filter((one) => one !== main),
    purpose:
      content.purpose ??
      `Finds what the ${name.replaceAll('-', ' ')} of a page show.`,
    isOnShow,
    /** Buyers look at one thing at a time: no ticking of several to change them together. */
    canChooseSeveral: SIDES[areaName] !== 'buying',
    canRemove: Boolean(main) && !RECORDS.includes(content.entity),
    /** A description may offer a step the thing doesn't have. */
    verbs: isOnShow
      ? []
      : content.verbs.filter(
          (verb) =>
            !main?.statuses ||
            main.statuses.some(({ value }) => value === verb),
        ),
    pages,
    /** Only those with a store to tell: a domain may have none, or one by hand with its own name. */
    get uses() {
      return planned.uses.filter((used) =>
        symbolsOf(`${areaName}/${used}/data-access`).names.has(
          `${pascal(used)}Store`,
        ),
      );
    },
    typeName: pascal(name),
    storeName: `${pascal(name)}Store`,
    access,
    isAlwaysOn: isAlwaysOn(area, planned),
    signedInPages: planned.signedInPages ?? [],
    sends: [...new Set(links('topic', 'from').map((link) => link.name))],
    hears: [...new Set(links('topic', 'to').map((link) => link.name))],
    handles: [...new Set(links('action', 'to').map((link) => link.name))],
    runs: [...new Set(links('action', 'from').map((link) => link.name))],
    /** What people send here: a form on a page or in a widget. */
    asks:
      pages.find(({ does }) => does === 'ask')?.slug ??
      planned.widgets
        .filter((widget) =>
          ['form', 'builder'].includes(familyOf(`${path}/${widget}`)?.name),
        )
        .map(slug)[0] ??
      (areaName === 'product' || planned.asks ? 'call-back' : undefined),
    keeps: pages.some(({ does, columns }) => does === 'settings' || columns),
  };
}

const BY_HAND = { intro: '', notes: [], base: {} };

function pageOf(path, page, content, first) {
  /** Nothing is told about a page that is written by hand. */
  const isByHand = !content.pages.has(slug(page));
  const told = content.pages.get(slug(page)) ?? { ...BY_HAND, name: page };
  const kind = kindOfPage(page, path);
  const isFirst = first === slug(page);
  const needsId = needsAnId(kind) || told.does === 'change';
  const at = isFirst ? path : `${path}/${slug(page)}`;
  return {
    ...told,
    isByHand,
    slug: slug(page),
    kind,
    isFirst,
    needsId,
    /** Where it is inside a market, without the id. */
    path: at,
    className: `${pascal(page)}Page`,
    configName: `${path}/${slug(page)}`,
  };
}

/** The page that shows one of these, to link to from a list. */
export function detailPathFor(domain, entity) {
  const page = domain.pages.find(
    (one) =>
      one.kind === 'detail' &&
      (one.entity ?? domain.main?.name) === entity.name,
  );
  return page?.path ?? HOMES[entity.name];
}

/** Where things live when their own domain isn't the one that lists them. */
const HOMES = {
  listing: 'listing/details',
  seller: 'listing/sellers',
  category: 'discovery/categories/category',
  collection: 'discovery/collections/collection',
  guide: 'discovery/guides/guide',
};
