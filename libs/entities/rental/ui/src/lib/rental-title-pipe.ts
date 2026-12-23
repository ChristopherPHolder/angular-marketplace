import { Pipe, PipeTransform } from '@angular/core';
import { Rental, rentalTitle } from '@marketplace/entities/rental/model';

/** What it is called: `{{ rental | rentalTitle }}`. Nothing while there is none. */
@Pipe({ name: 'rentalTitle' })
export class RentalTitlePipe implements PipeTransform {
  transform(rental: Rental | null | undefined): string {
    return rental ? rentalTitle(rental) : '';
  }
}
