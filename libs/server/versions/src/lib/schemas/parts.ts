import { Schema } from 'effect';
import { textUpTo } from '@marketplace/server/http';

/** What the sections of a configuration are made of. Names nobody knows are left out. */

export const list = <Item extends Schema.Constraint>(
  items: Item,
  most: number,
) => Schema.Array(items).check(Schema.isMaxLength(most));

export const byName = <Value extends Schema.Constraint>(
  value: Value,
  most: number,
) => Schema.Record(Schema.String, value).check(Schema.isMaxProperties(most));

/** `listing/details/gallery` */
export const path = textUpTo(200).check(
  Schema.isPattern(/^[a-z0-9]+[a-z0-9/-]*$/),
);

/** What people read on a page, so it can't be empty. */
export const label = (most: number) => textUpTo(most, 1);

/** Layouts and widgets read their own options, and replace what makes no sense. */
export const options = byName(Schema.Json, 40);

export const language = textUpTo(20).check(
  Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/),
);

/** Such as `2026-07-01`. */
export const date = Schema.String.check(
  Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/),
);

/** Names of kinds of listing. */
export const listed = list(path, 60);

export const theme = byName(textUpTo(200), 40);
export const interactions = byName(textUpTo(60), 40);
export const texts = (most: number) => byName(textUpTo(2000), most);
