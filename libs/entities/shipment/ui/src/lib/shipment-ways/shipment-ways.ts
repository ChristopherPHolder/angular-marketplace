import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Shipment } from '@marketplace/entities/shipment/model';

import { ShipmentBoard } from '../shipment-board/shipment-board';
import { ShipmentMonth } from '../shipment-month/shipment-month';
import { ShipmentTimeline } from '../shipment-timeline/shipment-timeline';
import { ShipmentComparison } from '../shipment-comparison/shipment-comparison';
import { ShipmentBreakdown } from '../shipment-breakdown/shipment-breakdown';
import { ShipmentFigures } from '../shipment-figures/shipment-figures';
import { ShipmentListSheet } from '../shipment-list-sheet/shipment-list-sheet';
import { ShipmentBulk } from '../shipment-bulk/shipment-bulk';

/** The deliveries of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-shipment-ways',
  imports: [
    ShipmentBoard,
    ShipmentBreakdown,
    ShipmentBulk,
    ShipmentComparison,
    ShipmentFigures,
    ShipmentListSheet,
    ShipmentMonth,
    ShipmentTimeline,
    TextPipe,
  ],
  templateUrl: './shipment-ways.html',
  styleUrl: './shipment-ways.scss',
})
export class ShipmentWays {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Shipment['status'];
  }>();

  protected readonly way = signal('list');
}
