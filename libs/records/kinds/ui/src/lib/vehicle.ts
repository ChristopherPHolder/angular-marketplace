import {
  VehicleCard,
  VehicleHighlight,
  VehicleInspector,
  VehicleLabel,
  VehicleRow,
  VehicleTile,
  VehicleWays,
} from '@marketplace/entities/vehicle/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws vehicles. */
export const vehicleViews: RecordViews = {
  input: 'vehicle',
  inputs: 'vehicles',
  ways: VehicleWays,
  row: VehicleRow,
  card: VehicleCard,
  label: VehicleLabel,
  inspector: VehicleInspector,
  looks: [VehicleLabel, VehicleHighlight, VehicleCard, VehicleTile],
};
