import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Guide,
  GUIDE_KIND,
  GuideDraft,
} from '@marketplace/entities/guide/model';
import {
  ContentSystemConnection,
  toOwnId,
} from '@marketplace/sources/content-system/connection';
import { fromGuide, toGuide } from './to-guide';

/** Guides from the content system. */
export function createContentSystemGuideSource(
  market: MarketConfiguration,
  connection: ContentSystemConnection,
): DataSource<Guide, GuideDraft> {
  return providerSource({
    kind: GUIDE_KIND,
    account: connection.account(market),
    resource: 'articles',
    toOwnId,
    toOurs: toGuide,
    toTheirs: fromGuide,
  });
}
