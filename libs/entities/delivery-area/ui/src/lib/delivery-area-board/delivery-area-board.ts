import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  DELIVERY_AREA_STATUSES,
  DeliveryArea,
} from '@marketplace/entities/delivery-area/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** Delivery areas in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-delivery-area-board',
  imports: [DeliveryAreaTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-board.html',
  styleUrl: './delivery-area-board.scss',
})
export class DeliveryAreaBoard {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    DELIVERY_AREA_STATUSES.map((status) => {
      const all = this.deliveryAreas().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.fee?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.deliveryAreas().find((one) => one.fee)?.fee?.currency ?? 'EUR',
  );
}
