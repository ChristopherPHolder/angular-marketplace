import { Pipe, PipeTransform } from '@angular/core';
import { Lot, lotTitle } from '@marketplace/entities/lot/model';

/** What it is called: `{{ lot | lotTitle }}`. Nothing while there is none. */
@Pipe({ name: 'lotTitle' })
export class LotTitlePipe implements PipeTransform {
  transform(lot: Lot | null | undefined): string {
    return lot ? lotTitle(lot) : '';
  }
}
