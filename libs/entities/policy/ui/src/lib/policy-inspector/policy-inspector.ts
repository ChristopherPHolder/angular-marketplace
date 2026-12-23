import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Policy } from '@marketplace/entities/policy/model';

import { PolicyDetailPanel } from '../policy-detail-panel/policy-detail-panel';
import { PolicyPrintSheet } from '../policy-print-sheet/policy-print-sheet';
import { PolicyQuickEdit } from '../policy-quick-edit/policy-quick-edit';
import { PolicyActivity } from '../policy-activity/policy-activity';
import { PolicyFlow } from '../policy-flow/policy-flow';

/** More ways to look at one policy. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-policy-inspector',
  imports: [
    PolicyActivity,
    PolicyDetailPanel,
    PolicyFlow,
    PolicyPrintSheet,
    PolicyQuickEdit,
    TextPipe,
  ],
  templateUrl: './policy-inspector.html',
  styleUrl: './policy-inspector.scss',
})
export class PolicyInspector {
  readonly policy = input.required<Policy>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Policy>>();

  protected readonly way = signal('');
}
