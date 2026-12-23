import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Partner } from '@marketplace/entities/partner/model';

import { PartnerDetailPanel } from '../partner-detail-panel/partner-detail-panel';
import { PartnerPrintSheet } from '../partner-print-sheet/partner-print-sheet';
import { PartnerQuickEdit } from '../partner-quick-edit/partner-quick-edit';
import { PartnerActivity } from '../partner-activity/partner-activity';
import { PartnerFlow } from '../partner-flow/partner-flow';

/** More ways to look at one partner. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-partner-inspector',
  imports: [
    PartnerActivity,
    PartnerDetailPanel,
    PartnerFlow,
    PartnerPrintSheet,
    PartnerQuickEdit,
    TextPipe,
  ],
  templateUrl: './partner-inspector.html',
  styleUrl: './partner-inspector.scss',
})
export class PartnerInspector {
  readonly partner = input.required<Partner>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Partner>>();

  protected readonly way = signal('');
}
