import { Pipe, PipeTransform } from '@angular/core';
import { Category, categoryTitle } from '@marketplace/entities/category/model';

/** What it is called: `{{ category | categoryTitle }}`. Nothing while there is none. */
@Pipe({ name: 'categoryTitle' })
export class CategoryTitlePipe implements PipeTransform {
  transform(category: Category | null | undefined): string {
    return category ? categoryTitle(category) : '';
  }
}
