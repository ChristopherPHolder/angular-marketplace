import {
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import {
  RENTAL_STATUSES,
  Rental,
  rentalTitle,
} from '@marketplace/entities/rental/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load rentals, and what is worth knowing about each. */
export const rentalData = recordData<Rental>({
  loader: RentalLoader,
  repository: RentalRepository,
  label: 'Rental',
  failed: 'We couldn’t load the rentals',
  titleOf: rentalTitle,
  sort: '-from',
  statuses: RENTAL_STATUSES,
  choices: { status: RENTAL_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'from', label: 'From', kind: 'date' },
  ],
});
