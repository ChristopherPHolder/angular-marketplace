import { Directive, TemplateRef, inject, input } from '@angular/core';

/**
 * Draws the cells of one column:
 * `<ng-template coreTableCell="price" [coreTableCellOf]="rows()" let-row>`.
 */
@Directive({ selector: 'ng-template[coreTableCell]' })
export class TableCell<T> {
  readonly coreTableCell = input.required<string>();
  /** Only tells TypeScript what a row is. */
  readonly coreTableCellOf = input<readonly T[]>([]);
  readonly template =
    inject<TemplateRef<{ readonly $implicit: T }>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _: TableCell<T>,
    context: unknown,
  ): context is { readonly $implicit: T } {
    return true;
  }
}
