import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Item } from '@marketplace/entities/item/model';

import { ItemDetailPanel } from '../item-detail-panel/item-detail-panel';
import { ItemPrintSheet } from '../item-print-sheet/item-print-sheet';
import { ItemQuickEdit } from '../item-quick-edit/item-quick-edit';
import { ItemActivity } from '../item-activity/item-activity';
import { ItemFlow } from '../item-flow/item-flow';

/** More ways to look at one item. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-item-inspector',
  imports: [
    ItemActivity,
    ItemDetailPanel,
    ItemFlow,
    ItemPrintSheet,
    ItemQuickEdit,
    TextPipe,
  ],
  templateUrl: './item-inspector.html',
  styleUrl: './item-inspector.scss',
})
export class ItemInspector {
  readonly item = input.required<Item>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Item>>();

  protected readonly way = signal('');
}
