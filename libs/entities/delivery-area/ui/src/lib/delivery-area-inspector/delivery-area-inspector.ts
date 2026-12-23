import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

import { DeliveryAreaDetailPanel } from '../delivery-area-detail-panel/delivery-area-detail-panel';
import { DeliveryAreaPrintSheet } from '../delivery-area-print-sheet/delivery-area-print-sheet';
import { DeliveryAreaQuickEdit } from '../delivery-area-quick-edit/delivery-area-quick-edit';
import { DeliveryAreaFlow } from '../delivery-area-flow/delivery-area-flow';

/** More ways to look at one delivery area. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-delivery-area-inspector',
  imports: [
    DeliveryAreaDetailPanel,
    DeliveryAreaFlow,
    DeliveryAreaPrintSheet,
    DeliveryAreaQuickEdit,
    TextPipe,
  ],
  templateUrl: './delivery-area-inspector.html',
  styleUrl: './delivery-area-inspector.scss',
})
export class DeliveryAreaInspector {
  readonly deliveryArea = input.required<DeliveryArea>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<DeliveryArea>>();

  protected readonly way = signal('');
}
