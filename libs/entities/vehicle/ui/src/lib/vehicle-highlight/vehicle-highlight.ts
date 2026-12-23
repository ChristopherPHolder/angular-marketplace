import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Vehicle, isInspectionDue } from '@marketplace/entities/vehicle/model';

/** What people look for in a vehicle. Every larger view has it in it. */
@Component({
  selector: 'entity-vehicle-highlight',
  imports: [Badge, NumberPipe, TextPipe],
  templateUrl: './vehicle-highlight.html',
  styleUrl: './vehicle-highlight.scss',
})
export class VehicleHighlight {
  readonly vehicle = input.required<Vehicle>();

  protected readonly due = computed(() => isInspectionDue(this.vehicle()));
}
