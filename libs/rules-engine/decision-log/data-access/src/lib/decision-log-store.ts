import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { ReportLoader } from '@marketplace/entities/report/data-access';
import { Report } from '@marketplace/entities/report/model';

/** Finds what the decision log of a page show. */
@Service()
export class DecisionLogStore {
  private readonly reportsLoader = inject(ReportLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);

  reports(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Report> | undefined> {
    return this.reportsLoader.list(request);
  }

  report(id: () => string | undefined): ResourceRef<Report | undefined> {
    return this.reportsLoader.one(id);
  }

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }
}
