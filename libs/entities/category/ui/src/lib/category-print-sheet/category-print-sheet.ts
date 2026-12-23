import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';

import { CategoryLabel } from '../category-label/category-label';
import { CategoryTitlePipe } from '../category-title-pipe';

/** One category on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-category-print-sheet',
  imports: [CategoryLabel, CategoryTitlePipe, NumberPipe, TextPipe],
  templateUrl: './category-print-sheet.html',
  styleUrl: './category-print-sheet.scss',
})
export class CategoryPrintSheet {
  readonly category = input.required<Category>();

  protected print(): void {
    globalThis.print?.();
  }
}
