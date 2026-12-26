import {
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { ReturnLabel } from '@marketplace/core/documents/ui';
import { ReturnLabelDocument } from '@marketplace/core/documents/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import { DAYS_TO_RETURN } from '@marketplace/orders/returns/util';
import { addDays, toDay } from '@marketplace/toolkit/dates';
import { ReturnSteps } from '../return-steps/return-steps';

/** A return that was asked for: the label to print, and what happens next. */
@Component({
  selector: 'orders-return-label-page',
  imports: [
    Alert,
    Button,
    Icon,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    ReturnLabel,
    ReturnSteps,
    Slot,
    TextPipe,
  ],
  templateUrl: './return-label-page.html',
  styleUrl: './return-label-page.scss',
})
export class ReturnLabelPage {
  private readonly store = inject(ReturnsStore);
  private readonly printer = inject(DocumentPrinter);
  private readonly paper = viewChild('paper', { read: ElementRef });

  protected readonly id = injectRouteId();
  protected readonly claim = this.store.one(this.id);
  private readonly found = computed(() =>
    this.claim.hasValue() ? this.claim.value() : undefined,
  );
  protected readonly orderId = computed(() => this.found()?.orderId);
  protected readonly order = this.store.order(this.orderId);
  private readonly bought = computed(() =>
    this.order.hasValue() ? this.order.value() : undefined,
  );
  /** The parcel it came in knows where it was sent from. */
  private readonly parcels = this.store.shipments(() => {
    const orderId = this.orderId();
    return orderId ? { filters: { orderId }, pageSize: 1 } : undefined;
  });

  protected readonly sendBefore = computed(() => {
    const { expectedAt, placedAt } = this.bought() ?? {};
    const arrived = expectedAt ?? placedAt ?? new Date().toISOString();
    return addDays(toDay(new Date(arrived)), DAYS_TO_RETURN);
  });
  protected readonly label = computed((): ReturnLabelDocument | undefined => {
    const claim = this.found();
    const order = this.bought();
    if (!claim || !order) return undefined;
    const parcel = this.parcels.hasValue()
      ? this.parcels.value().items[0]
      : undefined;
    return {
      sender: { name: order.buyerName, address: [order.addressName] },
      receiver: {
        name: order.sellerName,
        address: parcel ? [parcel.fromAddressName] : [],
      },
      service: parcel?.carrier ?? '',
      trackingCode: `R-${order.number}-${claim.id.split(':').at(-1)}`,
      weight: parcel && `${parcel.weight} kg`,
      order: order.number,
      sendBefore: this.sendBefore(),
      reason: claim.subject,
    };
  });
  protected readonly canWithdraw = computed(() => {
    const claim = this.found();
    return claim !== undefined && CLAIM_KIND.canBecome(claim, 'withdrawn');
  });
  protected readonly withdrawing = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Your return', isPrivate: true }));
  }

  protected print(): void {
    const paper = this.paper()?.nativeElement;
    if (paper) this.printer.print(paper, this.label()?.trackingCode ?? '');
  }

  protected withdraw({ id }: Claim): Promise<boolean> {
    return this.withdrawing.run(async () =>
      this.claim.set(await this.store.change(id, { status: 'withdrawn' })),
    );
  }

  protected again(): void {
    if (this.claim.error()) this.claim.reload();
    else this.order.reload();
  }
}
