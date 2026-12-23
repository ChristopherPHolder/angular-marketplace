import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Payout } from '@marketplace/entities/payout/model';

import { PayoutDetailPanel } from '../payout-detail-panel/payout-detail-panel';
import { PayoutPrintSheet } from '../payout-print-sheet/payout-print-sheet';
import { PayoutQuickEdit } from '../payout-quick-edit/payout-quick-edit';
import { PayoutActivity } from '../payout-activity/payout-activity';
import { PayoutFlow } from '../payout-flow/payout-flow';

/** More ways to look at one payout. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-payout-inspector',
  imports: [
    PayoutActivity,
    PayoutDetailPanel,
    PayoutFlow,
    PayoutPrintSheet,
    PayoutQuickEdit,
    TextPipe,
  ],
  templateUrl: './payout-inspector.html',
  styleUrl: './payout-inspector.scss',
})
export class PayoutInspector {
  readonly payout = input.required<Payout>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Payout>>();

  protected readonly way = signal('');
}
