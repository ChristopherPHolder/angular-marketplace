import { Pipe, PipeTransform } from '@angular/core';
import { Store, storeTitle } from '@marketplace/entities/store/model';

/** What it is called: `{{ store | storeTitle }}`. Nothing while there is none. */
@Pipe({ name: 'storeTitle' })
export class StoreTitlePipe implements PipeTransform {
  transform(shop: Store | null | undefined): string {
    return shop ? storeTitle(shop) : '';
  }
}
