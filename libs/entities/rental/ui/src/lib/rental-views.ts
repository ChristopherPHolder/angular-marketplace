import { KindViews } from '@marketplace/core/kinds/util';
import { Rental, RENTAL_KIND } from '@marketplace/entities/rental/model';
import { RentalHighlight } from './rental-highlight/rental-highlight';

/** What only rentals have, for the views and pages that all kinds share. */
export const RENTAL_VIEWS: KindViews<Rental> = {
  kind: RENTAL_KIND,
  highlight: RentalHighlight,
};
