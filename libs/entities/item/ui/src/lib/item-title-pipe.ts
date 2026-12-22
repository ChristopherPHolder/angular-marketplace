import { Pipe, PipeTransform } from '@angular/core';
import { Item, itemTitle } from '@marketplace/entities/item/model';

/** What it is called: `{{ item | itemTitle }}`. Nothing while there is none. */
@Pipe({ name: 'itemTitle' })
export class ItemTitlePipe implements PipeTransform {
  transform(item: Item | null | undefined): string {
    return item ? itemTitle(item) : '';
  }
}
