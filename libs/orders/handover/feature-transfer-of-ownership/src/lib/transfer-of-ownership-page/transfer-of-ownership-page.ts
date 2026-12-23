import { Component, computed, inject, input } from '@angular/core';
import { ErrorMessage, LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderChoice, OrderHighlight } from '@marketplace/entities/order/ui';
import { HandoverStore } from '@marketplace/orders/handover/data-access';
import { NEW_OWNER_STEPS, toNewOwner } from '../new-owner-questions';
import { TransferPaper } from '../transfer-paper/transfer-paper';

/** Who it belongs to from now on, on a paper both sign. */
@Component({
  selector: 'orders-transfer-of-ownership-page',
  imports: [
    ErrorMessage,
    FormFlowView,
    LoadFailure,
    LoadingState,
    OrderChoice,
    OrderHighlight,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TransferPaper,
  ],
  templateUrl: './transfer-of-ownership-page.html',
})
export class TransferOfOwnershipPage {
  private readonly store = inject(HandoverStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly order = this.store.one(this.orderId);
  protected readonly orders = this.store.list(() =>
    this.orderId()
      ? undefined
      : { filters: { status: 'ready,delivered' }, pageSize: 50 },
  );
  protected readonly flow = injectFormFlow(
    'orders/handover/transfer-of-ownership',
    NEW_OWNER_STEPS,
  );
  protected readonly owner = computed(() => toNewOwner(this.flow.answers()));

  constructor() {
    describePage(() => ({ title: 'Transfer of ownership', isPrivate: true }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'transfer-of-ownership',
        { ...this.owner() },
        this.orderId(),
      ),
    );
  }
}
