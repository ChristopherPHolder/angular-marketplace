import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** All delivery areas as one table for paper, with sums below. */
@Component({
  selector: 'entity-delivery-area-list-sheet',
  imports: [DeliveryAreaTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-list-sheet.html',
  styleUrl: './delivery-area-list-sheet.scss',
})
export class DeliveryAreaListSheet {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.deliveryAreas();
    return {
      fee: all.reduce((total, one) => total + (one.fee?.amount ?? 0), 0),
      freeFrom: all.reduce(
        (total, one) => total + (one.freeFrom?.amount ?? 0),
        0,
      ),
      leadDays: all.reduce((total, one) => total + (one.leadDays ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.deliveryAreas().find((one) => one.fee)?.fee?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
