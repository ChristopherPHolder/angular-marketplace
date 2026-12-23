import { Component, computed, inject, input } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeliveryStore } from '@marketplace/orders/delivery/data-access';
import { ParcelChoice } from '../parcel-choice/parcel-choice';
import { ParcelEvents } from '../parcel-events/parcel-events';
import { ParcelFacts } from '../parcel-facts/parcel-facts';
import { ParcelHelp } from '../parcel-help/parcel-help';
import { ParcelNewsView } from '../parcel-news-view/parcel-news-view';

/**
 * Where a parcel is. Opened with its id, with `?orderId=` for the parcels of an
 * order, or without anything for everything that is on its way.
 */
@Component({
  selector: 'orders-track-delivery-page',
  imports: [
    Button,
    DatePipe,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ParcelChoice,
    ParcelEvents,
    ParcelFacts,
    ParcelHelp,
    ParcelNewsView,
    Slot,
    TextPipe,
  ],
  templateUrl: './track-delivery-page.html',
})
export class TrackDeliveryPage {
  private readonly store = inject(DeliveryStore);

  readonly orderId = input<string>();
  private readonly id = injectRouteId();

  private readonly one = this.store.one(() => this.id() || undefined);
  private readonly many = this.store.list(() => {
    if (this.id()) return undefined;
    const orderId = this.orderId();
    const which: Readonly<Record<string, string>> = orderId
      ? { orderId }
      : { status: 'preparing,sent,delayed,out-for-delivery' };
    return { filters: { ...which, direction: 'outbound' }, pageSize: 50 };
  });
  protected readonly isLoaded = computed(() =>
    this.id() ? this.one.hasValue() : this.many.hasValue(),
  );
  protected readonly problem = computed(() =>
    this.id() ? this.one.error() : this.many.error(),
  );
  protected readonly parcels = computed(() => {
    if (this.id()) return this.one.hasValue() ? [this.one.value()] : [];
    return this.many.hasValue() ? this.many.value().items : [];
  });
  /** The one to show. With several, somebody chooses first. */
  protected readonly parcel = computed(() =>
    this.parcels().length === 1 ? this.parcels()[0] : undefined,
  );
  /** What there is to say while an order has no parcel. */
  protected readonly order = this.store.order(this.orderId);

  constructor() {
    describePage(() => ({ title: 'Track a delivery', isPrivate: true }));
  }

  protected reload(): void {
    if (this.id()) this.one.reload();
    else this.many.reload();
  }
}
