import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';

import { CategoryBoard } from '../category-board/category-board';
import { CategoryComparison } from '../category-comparison/category-comparison';
import { CategoryBreakdown } from '../category-breakdown/category-breakdown';
import { CategoryWall } from '../category-wall/category-wall';
import { CategoryListSheet } from '../category-list-sheet/category-list-sheet';
import { CategoryBulk } from '../category-bulk/category-bulk';

/** The categories of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-category-ways',
  imports: [
    CategoryBoard,
    CategoryBreakdown,
    CategoryBulk,
    CategoryComparison,
    CategoryListSheet,
    CategoryWall,
    TextPipe,
  ],
  templateUrl: './category-ways.html',
  styleUrl: './category-ways.scss',
})
export class CategoryWays {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Category['status'];
  }>();

  protected readonly way = signal('list');
}
