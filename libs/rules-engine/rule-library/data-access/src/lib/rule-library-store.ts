import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { AppLoader } from '@marketplace/entities/app/data-access';
import { App } from '@marketplace/entities/app/model';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';

/** Finds what the rule library of a page show. */
@Service()
export class RuleLibraryStore {
  private readonly businessRulesLoader = inject(BusinessRuleLoader);
  private readonly appsLoader = inject(AppLoader);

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

  apps(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<App> | undefined> {
    return this.appsLoader.list(request);
  }

  app(id: () => string | undefined): ResourceRef<App | undefined> {
    return this.appsLoader.one(id);
  }
}
