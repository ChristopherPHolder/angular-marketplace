import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Catalog } from '@marketplace/entities/catalog/model';

import { CatalogDetailPanel } from '../catalog-detail-panel/catalog-detail-panel';
import { CatalogPrintSheet } from '../catalog-print-sheet/catalog-print-sheet';
import { CatalogQuickEdit } from '../catalog-quick-edit/catalog-quick-edit';
import { CatalogActivity } from '../catalog-activity/catalog-activity';
import { CatalogFlow } from '../catalog-flow/catalog-flow';

/** More ways to look at one catalog. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-catalog-inspector',
  imports: [
    CatalogActivity,
    CatalogDetailPanel,
    CatalogFlow,
    CatalogPrintSheet,
    CatalogQuickEdit,
    TextPipe,
  ],
  templateUrl: './catalog-inspector.html',
  styleUrl: './catalog-inspector.scss',
})
export class CatalogInspector {
  readonly catalog = input.required<Catalog>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Catalog>>();

  protected readonly way = signal('');
}
