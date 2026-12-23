import {
  RentalCard,
  RentalHighlight,
  RentalInspector,
  RentalLabel,
  RentalRow,
  RentalTile,
  RentalWays,
} from '@marketplace/entities/rental/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws rentals. */
export const rentalViews: RecordViews = {
  input: 'rental',
  inputs: 'rentals',
  ways: RentalWays,
  row: RentalRow,
  card: RentalCard,
  label: RentalLabel,
  inspector: RentalInspector,
  looks: [RentalLabel, RentalHighlight, RentalCard, RentalTile],
};
