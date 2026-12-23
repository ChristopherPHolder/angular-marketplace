import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

import { BidDetailPanel } from '../bid-detail-panel/bid-detail-panel';
import { BidPrintSheet } from '../bid-print-sheet/bid-print-sheet';
import { BidQuickEdit } from '../bid-quick-edit/bid-quick-edit';
import { BidActivity } from '../bid-activity/bid-activity';
import { BidFlow } from '../bid-flow/bid-flow';

/** More ways to look at one bid. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-bid-inspector',
  imports: [
    BidActivity,
    BidDetailPanel,
    BidFlow,
    BidPrintSheet,
    BidQuickEdit,
    TextPipe,
  ],
  templateUrl: './bid-inspector.html',
  styleUrl: './bid-inspector.scss',
})
export class BidInspector {
  readonly bid = input.required<Bid>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Bid>>();

  protected readonly way = signal('');
}
