import { Pipe, PipeTransform } from '@angular/core';
import { Vehicle, vehicleTitle } from '@marketplace/entities/vehicle/model';

/** What it is called: `{{ vehicle | vehicleTitle }}`. Nothing while there is none. */
@Pipe({ name: 'vehicleTitle' })
export class VehicleTitlePipe implements PipeTransform {
  transform(vehicle: Vehicle | null | undefined): string {
    return vehicle ? vehicleTitle(vehicle) : '';
  }
}
