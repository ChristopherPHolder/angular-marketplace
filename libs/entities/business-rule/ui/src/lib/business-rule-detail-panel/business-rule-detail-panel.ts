import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';

import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** Everything about one rule beside a list, in groups that fold. */
@Component({
  selector: 'entity-business-rule-detail-panel',
  imports: [BusinessRuleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './business-rule-detail-panel.html',
  styleUrl: './business-rule-detail-panel.scss',
})
export class BusinessRuleDetailPanel {
  readonly businessRule = input.required<BusinessRule>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUSINESS_RULE_AREA_OPTIONS = BUSINESS_RULE_AREA_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.businessRule().id);
    this.copied.set(true);
  }
}
