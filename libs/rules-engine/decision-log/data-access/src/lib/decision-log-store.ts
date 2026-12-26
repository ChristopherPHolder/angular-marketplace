import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** What the rules decided, and why. */
@Service()
export class DecisionLogStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'rules-engine/decision-log';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
