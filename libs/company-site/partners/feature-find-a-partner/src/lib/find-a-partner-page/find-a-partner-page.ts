import { Component, inject } from '@angular/core';
import { PartnersStore } from '@marketplace/company-site/partners/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
} from '@marketplace/entities/partner/model';
import { PartnerCard, PartnerWays } from '@marketplace/entities/partner/ui';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-commission', label: 'Share of a sale: highest first' },
  { value: '-orders', label: 'Orders: highest first' },
  { value: 'earned', label: 'Cheapest first' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Kind', options: PARTNER_KIND_OPTIONS },
  { name: 'level', label: 'Level', options: PARTNER_LEVEL_OPTIONS },
];

/** Agencies and tool makers we work with. */
@Component({
  selector: 'company-site-find-a-partner-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PartnerCard,
    PartnerWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './find-a-partner-page.html',
})
export class FindAPartnerPage {
  private readonly store = inject(PartnersStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['kind', 'level'],
    always: { status: 'active' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Find a partner',
      description: 'Agencies and tool makers we work with.',
    }));
  }
}
