import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Claim } from '@marketplace/entities/claim/model';

import { ClaimDetailPanel } from '../claim-detail-panel/claim-detail-panel';
import { ClaimPrintSheet } from '../claim-print-sheet/claim-print-sheet';
import { ClaimQuickEdit } from '../claim-quick-edit/claim-quick-edit';
import { ClaimActivity } from '../claim-activity/claim-activity';
import { ClaimFlow } from '../claim-flow/claim-flow';

/** More ways to look at one claim. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-claim-inspector',
  imports: [
    ClaimActivity,
    ClaimDetailPanel,
    ClaimFlow,
    ClaimPrintSheet,
    ClaimQuickEdit,
    TextPipe,
  ],
  templateUrl: './claim-inspector.html',
  styleUrl: './claim-inspector.scss',
})
export class ClaimInspector {
  readonly claim = input.required<Claim>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Claim>>();

  protected readonly way = signal('');
}
