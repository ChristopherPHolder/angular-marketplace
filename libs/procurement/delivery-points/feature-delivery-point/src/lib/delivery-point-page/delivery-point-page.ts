import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Address, addressTitle } from '@marketplace/entities/address/model';
import {
  AddressCard,
  AddressHighlight,
  AddressInspector,
  AddressTitlePipe,
} from '@marketplace/entities/address/ui';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import { DeliveryPointPageFacts } from '../delivery-point-page-facts/delivery-point-page-facts';

/** Where it is, when it is open and what drivers should know. */
@Component({
  selector: 'procurement-delivery-point-page',
  imports: [
    ActionsMenu,
    AddressCard,
    AddressHighlight,
    AddressInspector,
    AddressTitlePipe,
    Alert,
    Arrangement,
    DeliveryPointPageFacts,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './delivery-point-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DeliveryPointPage {
  private readonly store = inject(DeliveryPointsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly address = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const address = this.address.hasValue()
        ? this.address.value()
        : undefined;
      return {
        title: address ? addressTitle(address) : 'Delivery point',
        description:
          'Where it is, when it is open and what drivers should know.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Address>): Promise<void> {
    const address = this.address.value();
    if (!address) return;
    await this.saving.run(async () =>
      this.address.set(await this.store.change(address.id, changes)),
    );
  }
}
