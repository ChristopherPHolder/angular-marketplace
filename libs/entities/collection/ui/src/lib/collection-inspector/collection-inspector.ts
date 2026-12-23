import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Collection } from '@marketplace/entities/collection/model';

import { CollectionDetailPanel } from '../collection-detail-panel/collection-detail-panel';
import { CollectionPrintSheet } from '../collection-print-sheet/collection-print-sheet';
import { CollectionQuickEdit } from '../collection-quick-edit/collection-quick-edit';
import { CollectionActivity } from '../collection-activity/collection-activity';
import { CollectionFlow } from '../collection-flow/collection-flow';

/** More ways to look at one collection. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-collection-inspector',
  imports: [
    CollectionActivity,
    CollectionDetailPanel,
    CollectionFlow,
    CollectionPrintSheet,
    CollectionQuickEdit,
    TextPipe,
  ],
  templateUrl: './collection-inspector.html',
  styleUrl: './collection-inspector.scss',
})
export class CollectionInspector {
  readonly collection = input.required<Collection>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Collection>>();

  protected readonly way = signal('');
}
