import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Shipment } from '@marketplace/entities/shipment/model';

import { ShipmentDetailPanel } from '../shipment-detail-panel/shipment-detail-panel';
import { ShipmentPrintSheet } from '../shipment-print-sheet/shipment-print-sheet';
import { ShipmentQuickEdit } from '../shipment-quick-edit/shipment-quick-edit';
import { ShipmentActivity } from '../shipment-activity/shipment-activity';
import { ShipmentFlow } from '../shipment-flow/shipment-flow';

/** More ways to look at one delivery. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-shipment-inspector',
  imports: [
    ShipmentActivity,
    ShipmentDetailPanel,
    ShipmentFlow,
    ShipmentPrintSheet,
    ShipmentQuickEdit,
    TextPipe,
  ],
  templateUrl: './shipment-inspector.html',
  styleUrl: './shipment-inspector.scss',
})
export class ShipmentInspector {
  readonly shipment = input.required<Shipment>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Shipment>>();

  protected readonly way = signal('');
}
