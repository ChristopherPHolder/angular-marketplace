import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Vehicle, isInspectionDue } from '@marketplace/entities/vehicle/model';

/** What people look for in a vehicle. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-vehicle-highlight',
  imports: [Badge, NumberPipe, TextPipe],
  templateUrl: './vehicle-highlight.html',
})
export class VehicleHighlight {
  readonly vehicle = input.required<Vehicle>();

  protected readonly due = computed(() => isInspectionDue(this.vehicle()));
}
