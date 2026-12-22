import { Component, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Pagination } from '@marketplace/design-system/pagination';

/** Below a list with several pages. Not there when everything fits on one. */
@Component({
  selector: 'core-list-pages',
  imports: [Pagination, TextPipe],
  template: `@if (count() > 1) {
    <ds-pagination
      [pageCount]="count()"
      [(page)]="page"
      [label]="'Pages' | text"
      [previousLabel]="'Previous page' | text"
      [nextLabel]="'Next page' | text"
      [pageLabel]="'Page' | text"
    />
  }`,
  styles: `
    ds-pagination {
      display: block;
      margin-block-start: calc(var(--space) * 6);
    }
  `,
})
export class ListPages {
  readonly count = input.required<number>();
  readonly page = model(1);
}
