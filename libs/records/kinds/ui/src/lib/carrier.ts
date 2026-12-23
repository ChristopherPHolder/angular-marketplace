import {
  CarrierCard,
  CarrierHighlight,
  CarrierInspector,
  CarrierLabel,
  CarrierRow,
  CarrierWays,
} from '@marketplace/entities/carrier/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws carriers. */
export const carrierViews: RecordViews = {
  input: 'carrier',
  inputs: 'carriers',
  ways: CarrierWays,
  row: CarrierRow,
  card: CarrierCard,
  label: CarrierLabel,
  inspector: CarrierInspector,
  looks: [CarrierLabel, CarrierHighlight, CarrierCard],
};
