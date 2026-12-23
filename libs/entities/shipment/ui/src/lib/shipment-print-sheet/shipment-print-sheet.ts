import { Component, input } from '@angular/core';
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

import { ShipmentLabel } from '../shipment-label/shipment-label';
import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** One delivery on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-shipment-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    ShipmentLabel,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-print-sheet.html',
  styleUrl: './shipment-print-sheet.scss',
})
export class ShipmentPrintSheet {
  readonly shipment = input.required<Shipment>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
