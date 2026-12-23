import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Vehicle } from '@marketplace/entities/vehicle/model';

import { VehicleDetailPanel } from '../vehicle-detail-panel/vehicle-detail-panel';
import { VehiclePrintSheet } from '../vehicle-print-sheet/vehicle-print-sheet';
import { VehicleQuickEdit } from '../vehicle-quick-edit/vehicle-quick-edit';
import { VehicleActivity } from '../vehicle-activity/vehicle-activity';
import { VehicleFlow } from '../vehicle-flow/vehicle-flow';

/** More ways to look at one vehicle. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-vehicle-inspector',
  imports: [
    TextPipe,
    VehicleActivity,
    VehicleDetailPanel,
    VehicleFlow,
    VehiclePrintSheet,
    VehicleQuickEdit,
  ],
  templateUrl: './vehicle-inspector.html',
  styleUrl: './vehicle-inspector.scss',
})
export class VehicleInspector {
  readonly vehicle = input.required<Vehicle>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Vehicle>>();

  protected readonly way = signal('');
}
