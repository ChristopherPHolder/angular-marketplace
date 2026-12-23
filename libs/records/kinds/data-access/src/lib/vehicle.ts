import {
  VehicleLoader,
  VehicleRepository,
} from '@marketplace/entities/vehicle/data-access';
import {
  VEHICLE_KIND_OPTIONS,
  VEHICLE_STATUSES,
  Vehicle,
  vehicleTitle,
} from '@marketplace/entities/vehicle/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load vehicles, and what is worth knowing about each. */
export const vehicleData = recordData<Vehicle>({
  loader: VehicleLoader,
  repository: VehicleRepository,
  label: 'Vehicle',
  failed: 'We couldn’t load the vehicles',
  titleOf: vehicleTitle,
  sort: 'name',
  statuses: VEHICLE_STATUSES,
  choices: { status: VEHICLE_STATUSES, kind: VEHICLE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'inspectionDueAt', label: 'Inspection due', kind: 'date' },
  ],
});
