import { Pipe, PipeTransform } from '@angular/core';
import { Carrier, carrierTitle } from '@marketplace/entities/carrier/model';

/** What it is called: `{{ carrier | carrierTitle }}`. Nothing while there is none. */
@Pipe({ name: 'carrierTitle' })
export class CarrierTitlePipe implements PipeTransform {
  transform(carrier: Carrier | null | undefined): string {
    return carrier ? carrierTitle(carrier) : '';
  }
}
