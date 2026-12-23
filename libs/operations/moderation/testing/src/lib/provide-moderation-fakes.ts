import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideRecordHistoriesFake } from '@marketplace/core/activity/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  Desk,
  EMPTY_DESK,
  HouseRules,
  toHouseRulesForm,
} from '@marketplace/operations/moderation/util';

/** What there is, and who looks at it. */
export interface ModerationSeed {
  readonly listings?: readonly Listing[];
  readonly reports?: readonly AbuseReport[];
  readonly rules?: HouseRules;
  readonly desk?: Desk;
  /** Without it, everything about moderation. */
  readonly permissions?: readonly string[];
}

const AREA = 'markets/wheels/areas/operations/moderation';
/** Where the rules of the market `wheels` are kept. */
export const HOUSE_RULES_PATH =
  'markets/wheels/settings/operations/moderation/house-rules';

/**
 * A market with listings to check, and a backend in memory:
 * `providers: [provideModerationFakes({ listings: [] })]`.
 */
export function provideModerationFakes({
  listings = listingMother.list(3, { status: 'review' }),
  reports = [],
  rules,
  desk = EMPTY_DESK,
  permissions = ['operations.moderation.view', 'operations.moderation.manage'],
}: ModerationSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:3', name: 'Noor Vale', permissions }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideFieldRegistryFake(),
    provideApiClientFake(),
    provideRecordHistoriesFake(),
    provideBrowserStorageFake(),
    provideListingRepositoryFake(),
    provideAbuseReportRepositoryFake(),
    provideSellerRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ListingRepositoryFake).setListings(listings);
      inject(AbuseReportRepositoryFake).setAbuseReports(reports);
      inject(SellerRepositoryFake).setSellers(
        [...new Set(listings.map(({ sellerId }) => sellerId))].map((id) =>
          sellerMother.build({ id }),
        ),
      );
      const api = inject(ApiClientFake);
      api.onGet(HOUSE_RULES_PATH, rules ? toHouseRulesForm(rules) : {});
      api.onPut(HOUSE_RULES_PATH, ({ body }: { body: unknown }) => body);
      api.onGet(`${AREA}/desk`, desk);
      for (const { id } of listings) {
        api.onPut(`${AREA}/looks/${encodeURIComponent(id)}`, desk);
      }
    }),
  ]);
}
