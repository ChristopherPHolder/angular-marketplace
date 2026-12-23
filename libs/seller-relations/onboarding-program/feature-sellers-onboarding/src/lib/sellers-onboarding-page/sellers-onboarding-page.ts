import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SELLER_KIND_OPTIONS,
  SELLER_STATUSES,
  SellerStatus,
} from '@marketplace/entities/seller/model';
import { SellerWays } from '@marketplace/entities/seller/ui';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';
import { SellersOnboardingPageTable } from '../sellers-onboarding-page-table/sellers-onboarding-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-rating', label: 'Rating: highest first' },
  { value: 'rating', label: 'Rating: lowest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
  { value: '-sales', label: 'Sales: highest first' },
  { value: '-answersWithin', label: 'Usually answers within: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: SELLER_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: SELLER_KIND_OPTIONS },
];

/** Sellers who joined and aren't selling yet. */
@Component({
  selector: 'seller-relations-sellers-onboarding-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SellerWays,
    SellersOnboardingPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './sellers-onboarding-page.html',
})
export class SellersOnboardingPage {
  private readonly store = inject(OnboardingProgramStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('seller-relations.onboarding-program.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-rating',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Sellers onboarding',
      description: 'Sellers who joined and aren’t selling yet.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: SellerStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: SellerStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
