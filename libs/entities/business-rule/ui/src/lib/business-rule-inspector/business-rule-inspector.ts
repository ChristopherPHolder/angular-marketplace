import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { BusinessRule } from '@marketplace/entities/business-rule/model';

import { BusinessRuleDetailPanel } from '../business-rule-detail-panel/business-rule-detail-panel';
import { BusinessRulePrintSheet } from '../business-rule-print-sheet/business-rule-print-sheet';
import { BusinessRuleQuickEdit } from '../business-rule-quick-edit/business-rule-quick-edit';
import { BusinessRuleActivity } from '../business-rule-activity/business-rule-activity';
import { BusinessRuleFlow } from '../business-rule-flow/business-rule-flow';

/** More ways to look at one rule. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-business-rule-inspector',
  imports: [
    BusinessRuleActivity,
    BusinessRuleDetailPanel,
    BusinessRuleFlow,
    BusinessRulePrintSheet,
    BusinessRuleQuickEdit,
    TextPipe,
  ],
  templateUrl: './business-rule-inspector.html',
  styleUrl: './business-rule-inspector.scss',
})
export class BusinessRuleInspector {
  readonly businessRule = input.required<BusinessRule>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<BusinessRule>>();

  protected readonly way = signal('');
}
