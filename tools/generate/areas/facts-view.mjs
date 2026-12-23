/** Which fields of an entity a page about it lists, and how: a name and a value each. */
import { LOOKS } from '../entities/looks.mjs';
import { REFERENCE_HOMES, aroundCell, cellFor } from './fields-view.mjs';

/**
 * What only staff and owners read: how a record is kept, what others do with
 * it, and what somebody told us in confidence.
 */
const STAFF_ONLY = {
  listing: [
    'type',
    'per',
    'saleMode',
    'videoAddress',
    'views',
    'favorites',
    'bids',
    'sponsored',
    'reviews',
  ],
  seller: ['kind', 'joinedAt', 'reviews'],
  category: ['path', 'parentId', 'marketId', 'types', 'position', 'featured'],
  collection: ['kind', 'listingIds', 'featured'],
  guide: ['kind', 'views'],
  user: ['email', 'phone', 'role', 'language', 'purchases', 'lastSeenAt'],
  question: ['helpful', 'listingId'],
  review: ['helpful'],
  bid: ['maximum', 'automatic'],
  conversation: ['kind', 'unread'],
  payment: ['risk', 'settledAt'],
  shipment: ['weight', 'parcels', 'cost'],
  case: ['priority', 'assigneeId', 'satisfaction'],
  quote: ['customerId'],
  'media-asset': ['bytes', 'ownerId'],
};

/** Whether everybody a page is for may read a field, or only who works with it. */
export const isForEverybody = (entity, { name }) =>
  !(STAFF_ONLY[entity.name] ?? []).includes(name);

export const isStaffPage = ({ access }) => access === 'permission';

/** What stands in the heading of a page already, besides the title. */
export const lookOf = (entity) => LOOKS[entity.name];
const isInHighlight = (entity, { name, nameField }) => {
  const { template, code = '' } = lookOf(entity).highlight;
  const said = `${template}${code}`;
  return [name, nameField].some(
    (one) => one && new RegExp(`[$)]\\.${one}\\b`).test(said),
  );
};

const LISTED = [
  'text',
  'number',
  'percentage',
  'rating',
  'money',
  'date',
  'flag',
  'choice',
  'list',
];

/**
 * @param hasHighlight whether the heading says what matters most
 * @param hasDates whether a history on the page has the dates
 */
export function factsOf(entity, domain, { hasHighlight, hasDates }) {
  const isMine = !isStaffPage(domain) && domain.access !== 'anyone';
  const isAmount = (field) => field.name === lookOf(entity).amount;
  return (
    entity.fields
      .filter(
        (field) =>
          LISTED.includes(field.kind) ||
          field.name === 'location' ||
          field.nameField,
      )
      .filter((field) => isStaffPage(domain) || isForEverybody(entity, field))
      .filter(({ name }) => !entity.title.includes(name))
      .filter((field) => !isAmount(field))
      .filter((field) => !(hasDates && field.kind === 'date'))
      .filter((field) => !(hasHighlight && isInHighlight(entity, field)))
      // Everything on somebody's own pages is about them.
      .filter(
        (field) =>
          !(
            isMine &&
            field.entity === 'user' &&
            !['withId', 'answeredById'].includes(field.name)
          ),
      )
  );
}

/** One line of the list, which isn't there when there is nothing to say. */
export function factRow(entity, field, domain, item) {
  const value = `${item}.${field.name}`;
  const cell = field.nameField
    ? aroundCell({ ...field, optional: false }, item)
    : field.name === 'location'
      ? `{{ ${value}.city }}`
      : field.kind === 'list'
        ? field.entity
          ? `{{ ${value}.length | number }}`
          : `{{ ${value}.join(', ') }}`
        : cellFor(entity, { ...field, optional: false }, item);
  const row = `<div>
  <dt>{{ '${field.label.replaceAll("'", '’')}' | text }}</dt>
  <dd>${cell}</dd>
</div>`;
  const when = conditionOf(field, value, domain);
  return when ? `@if (${when}) {\n${row}\n}` : row;
}

function conditionOf({ kind, optional }, value, domain) {
  switch (kind) {
    case 'flag':
      return value;
    case 'list':
      return optional ? `${value}?.length` : `${value}.length`;
    case 'number':
    case 'percentage':
    case 'rating':
      // Nobody but staff learns something from a zero.
      return isStaffPage(domain) ? optional && `${value} !== undefined` : value;
    case 'money':
      return isStaffPage(domain)
        ? optional && value
        : `${value}${optional ? '?' : ''}.amount`;
    default:
      return optional && value;
  }
}

export { REFERENCE_HOMES };
