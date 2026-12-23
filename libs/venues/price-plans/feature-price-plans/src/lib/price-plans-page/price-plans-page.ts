import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { PriceLine } from '../price-line/price-line';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Next first' },
  { value: 'title', label: 'By name' },
];
const TO_COME = 'draft,announced,on-sale,paused';

/** What each event charges, and what it brings when it is full. */
@Component({
  selector: 'venues-price-plans-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PriceLine,
    Slot,
    TextPipe,
  ],
  template: `
    <core-page-layout page="venues/price-plans/price-plans">
      <ng-template coreSlot="main">
        <core-page-heading
          heading="Price plans"
          intro="What each event charges, and what it brings when it is full."
        />
        <core-list-toolbar
          searchLabel="Search by name or hall"
          [orders]="orders"
          [text]="address.text()"
          [sort]="address.sort()"
          [total]="list.hasValue() ? list.value().total : undefined"
          (textChange)="address.show({ text: $event })"
          (sortChange)="address.show({ sort: $event })"
        />
        @if (list.hasValue()) {
          <ul>
            @for (event of list.value().items; track event.id) {
              <li>
                <venues-price-line
                  [event]="event"
                  [plan]="plans().get(event.venueId)"
                />
              </li>
            }
          </ul>
          @if (!list.value().items.length) {
            <core-list-empty
              icon="calendar"
              heading="Nothing here"
              hint="Once an event is planned, its prices show up here."
              [isNarrowed]="address.text() !== ''"
              (cleared)="address.clear()"
            />
          }
          <core-list-pages
            [count]="address.pageCount(list.value().total)"
            [page]="address.page()"
            (pageChange)="address.show({ page: $event })"
          />
        } @else if (list.error()) {
          <core-error-message
            message="We couldn’t load the events"
            (retry)="list.reload()"
          />
        } @else {
          <ds-loading-state like="row" [count]="6" [label]="'Loading' | text" />
        }
      </ng-template>
    </core-page-layout>
  `,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li + li {
      border-block-start: 1px solid var(--color-border);
    }
  `,
})
export class PricePlansPage {
  private readonly store = inject(EventsStore);
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    pageSize: 25,
  });
  protected readonly orders = ORDERS;
  protected readonly list = this.store.list(
    (): ListRequest => ({
      ...this.address.request(),
      filters: { status: TO_COME },
    }),
  );
  private readonly halls = this.store.openHalls();
  protected readonly plans = computed(
    () =>
      new Map(
        this.halls.hasValue()
          ? this.halls.value().items.map(({ id, plan }) => [id, plan] as const)
          : [],
      ),
  );

  constructor() {
    describePage(() => ({
      title: 'Price plans',
      description:
        'What each event charges, and what it brings when it is full.',
      isPrivate: true,
    }));
  }
}
