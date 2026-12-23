import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

import { SupplierBoard } from '../supplier-board/supplier-board';
import { SupplierMonth } from '../supplier-month/supplier-month';
import { SupplierTimeline } from '../supplier-timeline/supplier-timeline';
import { SupplierPlaces } from '../supplier-places/supplier-places';
import { SupplierComparison } from '../supplier-comparison/supplier-comparison';
import { SupplierBreakdown } from '../supplier-breakdown/supplier-breakdown';
import { SupplierFigures } from '../supplier-figures/supplier-figures';
import { SupplierWall } from '../supplier-wall/supplier-wall';
import { SupplierListSheet } from '../supplier-list-sheet/supplier-list-sheet';
import { SupplierBulk } from '../supplier-bulk/supplier-bulk';

/** The suppliers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-supplier-ways',
  imports: [
    SupplierBoard,
    SupplierBreakdown,
    SupplierBulk,
    SupplierComparison,
    SupplierFigures,
    SupplierListSheet,
    SupplierMonth,
    SupplierPlaces,
    SupplierTimeline,
    SupplierWall,
    TextPipe,
  ],
  templateUrl: './supplier-ways.html',
  styleUrl: './supplier-ways.scss',
})
export class SupplierWays {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Supplier['status'];
  }>();

  protected readonly way = signal('list');
}
