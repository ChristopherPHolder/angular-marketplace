import { Pipe, PipeTransform } from '@angular/core';
import { Catalog, catalogTitle } from '@marketplace/entities/catalog/model';

/** What it is called: `{{ catalog | catalogTitle }}`. Nothing while there is none. */
@Pipe({ name: 'catalogTitle' })
export class CatalogTitlePipe implements PipeTransform {
  transform(catalog: Catalog | null | undefined): string {
    return catalog ? catalogTitle(catalog) : '';
  }
}
