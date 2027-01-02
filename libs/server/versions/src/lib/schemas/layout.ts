import { Schema } from 'effect';
import type {
  NavigationItem,
  Section,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { moment, oneOf, textUpTo } from '@marketplace/server/http';
import {
  byName,
  interactions,
  label,
  list,
  listed,
  options,
  ownPicture,
  path,
  place,
} from './parts';

const { Struct, optionalKey } = Schema;

/** Who sees something, and when. */
const when = Struct({
  signedIn: optionalKey(Schema.Boolean),
  company: optionalKey(Schema.Boolean),
  permission: optionalKey(textUpTo(100)),
  audiences: optionalKey(list(textUpTo(80), 20)),
  listingTypes: optionalKey(listed),
  experiment: optionalKey(
    Struct({ name: textUpTo(60), group: oneOf(['a', 'b']) }),
  ),
  from: optionalKey(moment),
  until: optionalKey(moment),
});

const placed = {
  widget: path,
  design: optionalKey(textUpTo(60)),
  options: optionalKey(options),
  label: optionalKey(textUpTo(80)),
  only: optionalKey(oneOf(['phone', 'desktop'])),
  when: optionalKey(when),
};
/** @param depth how many may stand in for each other */
export const widget = (depth: number): Schema.Codec<WidgetPlacement> =>
  depth > 1
    ? Struct({ ...placed, fallback: optionalKey(widget(depth - 1)) })
    : Struct(placed);

const look = Struct({
  at: optionalKey(oneOf(['top'])),
  ground: optionalKey(
    oneOf(['soft', 'tinted', 'strong', 'main', 'picture', 'panel']),
  ),
  edge: optionalKey(oneOf(['waves'])),
  afloat: optionalKey(list(ownPicture, 8)),
  picture: optionalKey(ownPicture),
  badge: optionalKey(textUpTo(80)),
  title: optionalKey(textUpTo(120)),
  mark: optionalKey(textUpTo(80)),
  text: optionalKey(textUpTo(400)),
  space: optionalKey(oneOf(['none', 'little', 'much'])),
  heading: optionalKey(
    oneOf(['above', 'beside', 'centred', 'beside-tabs', 'beside-arrows']),
  ),
  link: optionalKey(
    Struct({
      label: label(60),
      path: place,
      as: optionalKey(oneOf(['link', 'button'])),
      at: optionalKey(oneOf(['title', 'end'])),
    }),
  ),
});

const arranged = {
  arrange: path,
  options: optionalKey(options),
  widgets: list(widget(4), 30),
  label: optionalKey(textUpTo(80)),
  look: optionalKey(look),
  when: optionalKey(when),
  onPhone: optionalKey(oneOf(['first', 'last'])),
};
/** @param depth how many may be inside of each other */
const section = (depth: number): Schema.Codec<Section> =>
  depth > 1
    ? Struct({
        ...arranged,
        sections: optionalKey(list(section(depth - 1), 20)),
      })
    : Struct(arranged);
const slots = byName(list(section(4), 20), 10);

export const page = Struct({
  // Empty for a page that only holds what its code brings.
  template: textUpTo(80).check(Schema.isPattern(/^[a-z0-9/-]*$/)),
  options: optionalKey(options),
  slots,
  replaces: optionalKey(list(textUpTo(40), 10)),
  interactions: optionalKey(interactions),
});

const choice = {
  label: label(60),
  path: place,
  icon: optionalKey(textUpTo(40)),
  module: optionalKey(path),
  permission: optionalKey(textUpTo(100)),
};
/** @param depth how many may be below each other */
export const menuItem = (depth: number): Schema.Codec<NavigationItem> =>
  depth > 1
    ? Struct({
        ...choice,
        children: optionalKey(list(menuItem(depth - 1), 30)),
      })
    : Struct(choice);

const attribute = Struct({
  name: path,
  label: label(80),
  type: path,
  unit: optionalKey(textUpTo(20)),
  options: optionalKey(list(textUpTo(80), 100)),
  group: optionalKey(textUpTo(60)),
  filter: optionalKey(oneOf(['range', 'list', 'menu', 'yes-no'])),
  icon: optionalKey(textUpTo(30)),
  onCard: optionalKey(Schema.Boolean),
  onPicture: optionalKey(Schema.Boolean),
  required: optionalKey(Schema.Boolean),
  settings: optionalKey(options),
});
/** Something people sell or own, with what can be said about it. */
const kind = { label: label(80), attributes: list(attribute, 80) };

export const catalog = byName(
  Struct({ ...kind, slots: optionalKey(slots) }),
  60,
);
export const things = byName(
  Struct({ ...kind, goesWith: optionalKey(listed) }),
  60,
);
