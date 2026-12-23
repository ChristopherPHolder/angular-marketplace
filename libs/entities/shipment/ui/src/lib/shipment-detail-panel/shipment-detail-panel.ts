import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SHIPMENT_DIRECTION_OPTIONS,
  Shipment,
} from '@marketplace/entities/shipment/model';

import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** Everything about one delivery beside a list, in groups that fold. */
@Component({
  selector: 'entity-shipment-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, ShipmentTitlePipe, TextPipe],
  templateUrl: './shipment-detail-panel.html',
  styleUrl: './shipment-detail-panel.scss',
})
export class ShipmentDetailPanel {
  readonly shipment = input.required<Shipment>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.shipment().id);
    this.copied.set(true);
  }
}
