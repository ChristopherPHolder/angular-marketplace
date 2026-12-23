import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Vehicle } from '@marketplace/entities/vehicle/model';

import { VehicleBoard } from '../vehicle-board/vehicle-board';
import { VehicleMonth } from '../vehicle-month/vehicle-month';
import { VehicleTimeline } from '../vehicle-timeline/vehicle-timeline';
import { VehicleComparison } from '../vehicle-comparison/vehicle-comparison';
import { VehicleBreakdown } from '../vehicle-breakdown/vehicle-breakdown';
import { VehicleFigures } from '../vehicle-figures/vehicle-figures';
import { VehicleListSheet } from '../vehicle-list-sheet/vehicle-list-sheet';
import { VehicleBulk } from '../vehicle-bulk/vehicle-bulk';

/** The vehicles of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-vehicle-ways',
  imports: [
    TextPipe,
    VehicleBoard,
    VehicleBreakdown,
    VehicleBulk,
    VehicleComparison,
    VehicleFigures,
    VehicleListSheet,
    VehicleMonth,
    VehicleTimeline,
  ],
  templateUrl: './vehicle-ways.html',
  styleUrl: './vehicle-ways.scss',
})
export class VehicleWays {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Vehicle['status'];
  }>();

  protected readonly way = signal('list');
}
