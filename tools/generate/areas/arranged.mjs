/**
 * Several things of one entity in one of the usual arrangements: `<entity-listing-collection>`
 * for listings, `<core-arrangement>` for everything else. Both know how to place them,
 * so a page or a widget only says what they are and how they stand.
 */

import { viewOf } from './about.mjs';
import { map } from '../../map/libraries.mjs';

/** Designs that are nothing but an arrangement, with the view of an entity that fits it. */
const USUAL = {
  grid: { like: 'grid', view: 'card' },
  equal: { like: 'grid', view: 'tile', isSmall: true },
  'small tiles': { like: 'grid', view: 'card' },
  covers: { like: 'grid', view: 'tile', isSmall: true },
  cards: { like: 'grid', view: 'card' },
  'large tiles': { like: 'large-tiles', view: 'card' },
  mosaic: { like: 'mosaic', view: 'tile', isSmall: true },
  masonry: { like: 'masonry', view: 'card' },
  wall: { like: 'wall', view: 'tile', isSmall: true },
  rows: { like: 'rows', view: 'row' },
  list: { like: 'rows', view: 'row' },
  'detailed rows': { like: 'rows', view: 'row' },
  carousel: { like: 'carousel', view: 'card' },
  'portrait cards': { like: 'carousel', view: 'tile', isSmall: true },
};

/** The cards `<entity-listing-collection>` takes besides the usual one of an arrangement. */
const LISTING_CARDS = {
  card: 'card',
  'minimal-card': 'minimal',
  'overlay-card': 'overlay',
  row: 'row',
  'horizontal-card': 'horizontal',
  'detailed-card': 'detailed',
};

/** What it takes without being told, see `USUAL_CARDS` there. */
const USUAL_CARDS = {
  grid: 'minimal-card',
  'large-tiles': 'card',
  mosaic: 'overlay-card',
  masonry: 'minimal-card',
  wall: 'overlay-card',
  rows: 'row',
  carousel: 'card',
};

/** Every entity has a card. Other views only where the map plans them. */
export const hasView = ({ name }, view) =>
  view === 'card' ||
  map.entities.some(
    (one) => one.name === name && (one.views ?? []).includes(view),
  );

export const isArrangement = (look) => look in USUAL;

/** The arrangement behind a look, unless it takes another view than a row or a card. */
export const arrangementOf = (look) =>
  ['row', 'card'].includes(USUAL[look]?.view) ? USUAL[look].like : undefined;

/**
 * @param look a name from `USUAL`
 * @param of.items the expression for them, such as `listings()`
 * @param of.label what they are together, as an expression without the pipe: `'Similar'`
 * @param of.link the page of one of them, without its id
 * @param of.view another view of the entity than the usual one
 * @param of.isEven for a fixed number of them, which then fill their rows
 * @param of.below what stands under each, called by the name of the entity
 */
export function arranged(
  entity,
  look,
  { items, label, link, view, isEven, below },
) {
  const usual = USUAL[look];
  if (!usual) throw new Error(`"${look}" is more than an arrangement`);
  const { name, variable, propertyName } = entity;
  const like = usual.like === 'grid' ? '' : ` like="${usual.like}"`;
  // Only a grid has columns to choose.
  const even = isEven && usual.like === 'grid' ? ' even' : '';
  const about = `${like}${even} [label]="${label} | text"`;
  if (name === 'listing' && !below) {
    const card =
      view && view !== USUAL_CARDS[usual.like]
        ? ` card="${LISTING_CARDS[view]}"`
        : '';
    return `<entity-listing-collection${about}${card}${link ? ` link="${link}"` : ''} [listings]="${items}" />`;
  }
  const wanted = view ?? (name === 'listing' ? 'minimal-card' : usual.view);
  const shown = name === 'listing' ? wanted : viewOf(name, wanted);
  const small =
    (usual.isSmall && shown === wanted) || name === 'listing' ? ' small' : '';
  const one = `<entity-${name}-${shown}${below ? '' : ` *coreEach="let ${variable} of ${items}"`} [${propertyName}]="${variable}"${link ? ` [link]="'${link}/' + ${variable}.id"` : ''} />`;
  return `<core-arrangement${about}${small}>
  ${
    below
      ? `<div class="one" *coreEach="let ${variable} of ${items}">
    ${one}
    ${below}
  </div>`
      : one
  }
</core-arrangement>`;
}
