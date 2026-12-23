import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SHIPMENT_DIRECTION_OPTIONS,
  SHIPMENT_STATUSES,
  Shipment,
} from '@marketplace/entities/shipment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** Deliveries in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-shipment-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-board.html',
  styleUrl: './shipment-board.scss',
})
export class ShipmentBoard {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SHIPMENT_STATUSES.map((status) => {
      const all = this.shipments().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.cost?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.shipments().find((one) => one.cost)?.cost?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;
}
