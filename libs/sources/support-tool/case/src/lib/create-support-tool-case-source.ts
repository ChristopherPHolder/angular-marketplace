import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Case, CASE_KIND, CaseDraft } from '@marketplace/entities/case/model';
import {
  SupportToolConnection,
  toOwnId,
} from '@marketplace/sources/support-tool/connection';
import { fromCase, toCase } from './to-case';

/** Cases from the support tool. */
export function createSupportToolCaseSource(
  market: MarketConfiguration,
  connection: SupportToolConnection,
): DataSource<Case, CaseDraft> {
  return providerSource({
    kind: CASE_KIND,
    account: connection.account(market),
    resource: 'tickets',
    toOwnId,
    toOurs: toCase,
    toTheirs: fromCase,
    cannot: ['remove'],
  });
}
