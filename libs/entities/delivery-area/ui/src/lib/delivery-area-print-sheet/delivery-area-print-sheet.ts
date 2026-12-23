import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

import { DeliveryAreaLabel } from '../delivery-area-label/delivery-area-label';
import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** One delivery area on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-delivery-area-print-sheet',
  imports: [
    DeliveryAreaLabel,
    DeliveryAreaTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './delivery-area-print-sheet.html',
  styleUrl: './delivery-area-print-sheet.scss',
})
export class DeliveryAreaPrintSheet {
  readonly deliveryArea = input.required<DeliveryArea>();

  protected print(): void {
    globalThis.print?.();
  }
}
