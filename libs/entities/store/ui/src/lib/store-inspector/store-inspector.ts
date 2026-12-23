import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

import { StoreDetailPanel } from '../store-detail-panel/store-detail-panel';
import { StorePrintSheet } from '../store-print-sheet/store-print-sheet';
import { StoreQuickEdit } from '../store-quick-edit/store-quick-edit';
import { StoreActivity } from '../store-activity/store-activity';
import { StoreFlow } from '../store-flow/store-flow';

/** More ways to look at one store. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-store-inspector',
  imports: [
    StoreActivity,
    StoreDetailPanel,
    StoreFlow,
    StorePrintSheet,
    StoreQuickEdit,
    TextPipe,
  ],
  templateUrl: './store-inspector.html',
  styleUrl: './store-inspector.scss',
})
export class StoreInspector {
  readonly store = input.required<Store>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Store>>();

  protected readonly way = signal('');
}
