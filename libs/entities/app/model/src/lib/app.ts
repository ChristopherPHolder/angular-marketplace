import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { AppCategory, AppPricing, AppStatus } from './app-options';

export interface AppVersion {
  readonly number: number;
  readonly note: string;
  readonly permissions: readonly string[];
  readonly publishedAt: string;
}

/** One app, whichever source it comes from. */
export interface App {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: AppStatus;
  readonly name: string;
  readonly summary: string;
  readonly description: string;
  readonly logo?: Picture;
  readonly pictures: readonly Picture[];
  readonly category: AppCategory;
  readonly developerId: string;
  readonly developerName: string;
  readonly permissions: readonly string[];
  readonly pricing: AppPricing;
  readonly price?: Money;
  readonly website?: string;
  readonly privacyAddress?: string;
  readonly supportEmail: string;
  readonly places: readonly string[];
  readonly version: number;
  readonly versions: readonly AppVersion[];
  readonly installs: number;
  readonly rating: number;
  readonly reviews: number;
  readonly reviewNote?: string;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type AppDraft = Omit<
  App,
  | 'id'
  | 'developerName'
  | 'version'
  | 'versions'
  | 'installs'
  | 'rating'
  | 'reviews'
  | 'reviewNote'
  | 'updatedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: AppStatus;
};
