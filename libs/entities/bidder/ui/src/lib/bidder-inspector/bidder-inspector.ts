import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Bidder } from '@marketplace/entities/bidder/model';

import { BidderDetailPanel } from '../bidder-detail-panel/bidder-detail-panel';
import { BidderPrintSheet } from '../bidder-print-sheet/bidder-print-sheet';
import { BidderQuickEdit } from '../bidder-quick-edit/bidder-quick-edit';
import { BidderActivity } from '../bidder-activity/bidder-activity';
import { BidderFlow } from '../bidder-flow/bidder-flow';

/** More ways to look at one bidder. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-bidder-inspector',
  imports: [
    BidderActivity,
    BidderDetailPanel,
    BidderFlow,
    BidderPrintSheet,
    BidderQuickEdit,
    TextPipe,
  ],
  templateUrl: './bidder-inspector.html',
  styleUrl: './bidder-inspector.scss',
})
export class BidderInspector {
  readonly bidder = input.required<Bidder>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Bidder>>();

  protected readonly way = signal('');
}
