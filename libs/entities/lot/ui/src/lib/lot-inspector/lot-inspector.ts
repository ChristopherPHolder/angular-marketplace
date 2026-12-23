import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

import { LotDetailPanel } from '../lot-detail-panel/lot-detail-panel';
import { LotPrintSheet } from '../lot-print-sheet/lot-print-sheet';
import { LotQuickEdit } from '../lot-quick-edit/lot-quick-edit';
import { LotActivity } from '../lot-activity/lot-activity';
import { LotFlow } from '../lot-flow/lot-flow';

/** More ways to look at one lot. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-lot-inspector',
  imports: [
    LotActivity,
    LotDetailPanel,
    LotFlow,
    LotPrintSheet,
    LotQuickEdit,
    TextPipe,
  ],
  templateUrl: './lot-inspector.html',
  styleUrl: './lot-inspector.scss',
})
export class LotInspector {
  readonly lot = input.required<Lot>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Lot>>();

  protected readonly way = signal('');
}
