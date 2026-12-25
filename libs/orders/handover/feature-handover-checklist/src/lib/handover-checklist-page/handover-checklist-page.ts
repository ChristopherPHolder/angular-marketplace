import { Component, computed, inject, input } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { injectRemembered } from '@marketplace/core/storage/util';
import { Alert } from '@marketplace/design-system/alert';
import { Progress } from '@marketplace/design-system/progress';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { OrderHighlight } from '@marketplace/entities/order/ui';
import { HandoverStore } from '@marketplace/orders/handover/data-access';
import {
  EMPTY_HANDOVER,
  HandoverRecord,
  handoverProgress,
  readHandoverRecords,
} from '@marketplace/orders/handover/util';
import { HandoverDamage } from '../handover-damage/handover-damage';
import { HandoverDone } from '../handover-done/handover-done';
import { HandoverOrderChoice } from '../handover-order-choice/handover-order-choice';
import { HandoverPoints } from '../handover-points/handover-points';
import { HandoverReadings } from '../handover-readings/handover-readings';
import { HandoverSigning } from '../handover-signing/handover-signing';

/** Go through it together, before the keys change hands. */
@Component({
  selector: 'orders-handover-checklist-page',
  imports: [
    Alert,
    HandoverDamage,
    HandoverDone,
    HandoverOrderChoice,
    HandoverPoints,
    HandoverReadings,
    HandoverSigning,
    LoadFailure,
    LoadingState,
    OrderHighlight,
    PageHeading,
    PageLayout,
    Progress,
    Slot,
    TextPipe,
  ],
  templateUrl: './handover-checklist-page.html',
  styles: `
    .list {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block-start: calc(var(--space) * 5);
    }
    ds-progress {
      margin-block: calc(var(--space) * 4);
    }
  `,
})
export class HandoverChecklistPage {
  private readonly store = inject(HandoverStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly order = this.store.one(this.orderId);
  /** Kept in this browser: in a garage there is often no network. */
  private readonly records = injectRemembered(
    'orders/handover',
    readHandoverRecords,
  );
  protected readonly record = computed(
    () => this.records()[this.orderId() ?? ''] ?? EMPTY_HANDOVER,
  );
  protected readonly progress = computed(() => handoverProgress(this.record()));
  protected readonly isReady = computed(
    () =>
      this.order.hasValue() &&
      ORDER_KIND.canBecome(this.order.value(), 'delivered'),
  );
  protected readonly signing = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Handover checklist', isPrivate: true }));
  }

  protected change(changes: Partial<HandoverRecord>): void {
    const orderId = this.orderId();
    if (!orderId) return;
    this.records.set({
      ...this.records(),
      [orderId]: { ...this.record(), ...changes },
    });
  }

  protected agree({ id }: Order): Promise<boolean> {
    return this.signing.run(async () => {
      await this.store.send('handover-checklist', { ...this.record() }, id);
      this.order.set(await this.store.change(id, { status: 'delivered' }));
    });
  }
}
