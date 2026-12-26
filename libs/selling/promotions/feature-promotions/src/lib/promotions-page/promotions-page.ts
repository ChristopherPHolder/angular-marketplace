import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
} from '@marketplace/entities/promotion/model';
import { PromotionsStore } from '@marketplace/selling/promotions/data-access';
import { toDay } from '@marketplace/toolkit/dates';
import { OwnPromotion } from '../own-promotion/own-promotion';
import { PromotionCalendar } from '../promotion-calendar/promotion-calendar';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'endsAt', label: 'Ending first' },
  { value: '-used', label: 'Most used first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: PROMOTION_STATUSES },
  { name: 'kind', label: 'What it gives', options: PROMOTION_KIND_OPTIONS },
];

/** Everything a seller gives, gave or is about to give. */
@Component({
  selector: 'selling-promotions-page',
  imports: [
    Button,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    OwnPromotion,
    PageHeading,
    PageLayout,
    PageSection,
    PromotionCalendar,
    Slot,
    TextPipe,
  ],
  templateUrl: './promotions-page.html',
  styleUrl: './promotions-page.scss',
})
export class PromotionsPage {
  private readonly store = inject(PromotionsStore);
  private readonly permissions = inject(Permissions);

  protected readonly today = toDay(new Date());
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.promotions.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startsAt',
    filters: ['status', 'kind'],
    pageSize: 12,
  });
  protected readonly list = keepShowing(
    this.store.list(() => this.address.request()),
  );
  protected readonly running = this.store.list(() => ({
    filters: { status: 'active,planned,paused' },
    sort: 'startsAt',
    pageSize: 50,
  }));
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({ title: 'Promotions', isPrivate: true }));
  }
}
