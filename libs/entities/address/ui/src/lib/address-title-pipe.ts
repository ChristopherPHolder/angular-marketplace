import { Pipe, PipeTransform } from '@angular/core';
import { Address, addressTitle } from '@marketplace/entities/address/model';

/** What it is called: `{{ address | addressTitle }}`. Nothing while there is none. */
@Pipe({ name: 'addressTitle' })
export class AddressTitlePipe implements PipeTransform {
  transform(address: Address | null | undefined): string {
    return address ? addressTitle(address) : '';
  }
}
