import { Pipe, PipeTransform } from '@angular/core';
import {
  Collection,
  collectionTitle,
} from '@marketplace/entities/collection/model';

/** What it is called: `{{ collection | collectionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'collectionTitle' })
export class CollectionTitlePipe implements PipeTransform {
  transform(collection: Collection | null | undefined): string {
    return collection ? collectionTitle(collection) : '';
  }
}
