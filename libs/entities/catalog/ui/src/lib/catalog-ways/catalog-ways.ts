import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Catalog } from '@marketplace/entities/catalog/model';

import { CatalogBoard } from '../catalog-board/catalog-board';
import { CatalogMonth } from '../catalog-month/catalog-month';
import { CatalogTimeline } from '../catalog-timeline/catalog-timeline';
import { CatalogComparison } from '../catalog-comparison/catalog-comparison';
import { CatalogBreakdown } from '../catalog-breakdown/catalog-breakdown';
import { CatalogListSheet } from '../catalog-list-sheet/catalog-list-sheet';
import { CatalogBulk } from '../catalog-bulk/catalog-bulk';

/** The catalogs of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-catalog-ways',
  imports: [
    CatalogBoard,
    CatalogBreakdown,
    CatalogBulk,
    CatalogComparison,
    CatalogListSheet,
    CatalogMonth,
    CatalogTimeline,
    TextPipe,
  ],
  templateUrl: './catalog-ways.html',
  styleUrl: './catalog-ways.scss',
})
export class CatalogWays {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Catalog['status'];
  }>();

  protected readonly way = signal('list');
}
