import { KindViews } from '@marketplace/core/kinds/util';
import { Vehicle, VEHICLE_KIND } from '@marketplace/entities/vehicle/model';
import { VehicleHighlight } from './vehicle-highlight/vehicle-highlight';

/** What only vehicles have, for the views and pages that all kinds share. */
export const VEHICLE_VIEWS: KindViews<Vehicle> = {
  kind: VEHICLE_KIND,
  highlight: VehicleHighlight,
};
