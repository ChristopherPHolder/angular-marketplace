import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  SHIPMENT_DIRECTION_OPTIONS,
  Shipment,
} from '@marketplace/entities/shipment/model';
import {
  ShipmentLabel,
  ShipmentTitlePipe,
} from '@marketplace/entities/shipment/ui';
import { LateStopsOptions } from '../late-stops-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'fleet-late-stops-table',
  imports: [
    ChoicePipe,
    MoneyPipe,
    ShipmentLabel,
    ShipmentTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './late-stops-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class LateStopsTable {
  readonly options = input.required<LateStopsOptions>();
  readonly shipments = input.required<readonly Shipment[]>();

  protected readonly directionOptions = SHIPMENT_DIRECTION_OPTIONS;
}
