import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';

import { CategoryDetailPanel } from '../category-detail-panel/category-detail-panel';
import { CategoryPrintSheet } from '../category-print-sheet/category-print-sheet';
import { CategoryQuickEdit } from '../category-quick-edit/category-quick-edit';
import { CategoryFlow } from '../category-flow/category-flow';

/** More ways to look at one category. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-category-inspector',
  imports: [
    CategoryDetailPanel,
    CategoryFlow,
    CategoryPrintSheet,
    CategoryQuickEdit,
    TextPipe,
  ],
  templateUrl: './category-inspector.html',
  styleUrl: './category-inspector.scss',
})
export class CategoryInspector {
  readonly category = input.required<Category>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Category>>();

  protected readonly way = signal('');
}
