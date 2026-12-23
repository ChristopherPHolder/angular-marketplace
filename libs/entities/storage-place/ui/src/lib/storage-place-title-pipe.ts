import { Pipe, PipeTransform } from '@angular/core';
import {
  StoragePlace,
  storagePlaceTitle,
} from '@marketplace/entities/storage-place/model';

/** What it is called: `{{ storagePlace | storagePlaceTitle }}`. Nothing while there is none. */
@Pipe({ name: 'storagePlaceTitle' })
export class StoragePlaceTitlePipe implements PipeTransform {
  transform(storagePlace: StoragePlace | null | undefined): string {
    return storagePlace ? storagePlaceTitle(storagePlace) : '';
  }
}
