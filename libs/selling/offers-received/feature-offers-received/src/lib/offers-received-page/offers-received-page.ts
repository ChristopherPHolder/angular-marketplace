import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListPages, ListToolbar } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OffersReceivedStore } from '@marketplace/selling/offers-received/data-access';
import { byListing } from '@marketplace/selling/offers-received/util';
import { StageTab, StageTabs } from '@marketplace/selling/parts/ui';
import { OffersOnListing } from '../offers-on-listing/offers-on-listing';

const STAGES = [
  { value: 'answer', label: 'Your turn', status: 'open' },
  { value: 'buyer', label: 'Waiting for the buyer', status: 'countered' },
  { value: 'agreed', label: 'Agreed', status: 'accepted,paid' },
  { value: 'over', label: 'Over', status: 'declined,withdrawn,expired' },
] as const;

/** What people would pay, thing by thing. */
@Component({
  selector: 'selling-offers-received-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    OffersOnListing,
    PageHeading,
    PageLayout,
    Slot,
    StageTabs,
    TextPipe,
  ],
  template: `<core-page-layout page="selling/offers-received/offers-received">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Offers received"
        intro="An offer is open for two days. After that it runs out by itself."
      />
      <selling-stage-tabs
        [tabs]="tabs"
        [value]="address.filters()['stage']"
        (valueChange)="address.show({ stage: $event })"
      />
      <core-list-toolbar
        searchLabel="Search by item or buyer"
        [text]="address.text()"
        [total]="list.hasValue() ? list.value().total : undefined"
        (textChange)="address.show({ text: $event })"
      />
      @if (list.hasValue()) {
        @if (groups().length) {
          <div class="groups">
            @for (group of groups(); track group.listingId) {
              <selling-offers-on-listing [group]="group" />
            }
          </div>
          <core-list-pages
            [count]="address.pageCount(list.value().total)"
            [page]="address.page()"
            (pageChange)="address.show({ page: $event })"
          />
        } @else {
          <core-list-empty
            icon="tag"
            heading="No offers right now"
            hint="Buyers can make one on every listing that takes offers."
            [isNarrowed]="address.isNarrowed()"
            (cleared)="address.clear()"
          />
        }
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load the offers"
          (retry)="list.reload()"
        />
      } @else {
        <ds-loading-state like="card" [count]="3" [label]="'Loading' | text" />
      }
    </ng-template>
  </core-page-layout>`,
  styles: `
    .groups {
      display: grid;
      gap: calc(var(--space) * 5);
      margin-block-end: calc(var(--space) * 5);
    }
  `,
})
export class OffersReceivedPage {
  private readonly store = inject(OffersReceivedStore);

  protected readonly address = injectListAddress({
    sort: 'expiresAt',
    filters: ['stage'],
  });
  protected readonly list = this.store.list(() => {
    const { filters: { stage, ...others } = {}, ...asked } =
      this.address.request();
    const status = STAGES.find(({ value }) => value === stage)?.status;
    return { ...asked, filters: { ...others, ...(status && { status }) } };
  });
  protected readonly groups = computed(() =>
    byListing(this.list.hasValue() ? this.list.value().items : []),
  );
  protected readonly tabs: readonly StageTab[] = STAGES.map(
    ({ value, label, status }) => ({
      value,
      label,
      count: this.store.count({ status }),
    }),
  );

  constructor() {
    describePage(() => ({ title: 'Offers received', isPrivate: true }));
  }
}
