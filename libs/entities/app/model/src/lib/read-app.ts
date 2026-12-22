import type { App, AppVersion } from './app';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  APP_STATUSES,
} from './app-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const readAppVersion = object<AppVersion>(
  {
    number: number,
    note: text,
    permissions: listOf(text),
    publishedAt: moment,
  },
  {},
);

const read = object<App>(
  {
    id: text,
    status: oneOf(APP_STATUSES),
    name: text,
    summary: text,
    description: text,
    logo: picture,
    pictures: listOf(picture),
    category: oneOf(APP_CATEGORY_OPTIONS),
    developerId: text,
    developerName: text,
    permissions: listOf(text),
    pricing: oneOf(APP_PRICING_OPTIONS),
    supportEmail: text,
    places: listOf(text),
    version: number,
    versions: listOf(readAppVersion),
    installs: number,
    rating: number,
    reviews: number,
    updatedAt: moment,
  },
  {
    price: money,
    website: text,
    privacyAddress: text,
    reviewNote: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readApp(value: unknown): App | undefined {
  return read(value);
}
