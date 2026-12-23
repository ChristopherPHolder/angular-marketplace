import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { PlanLoader } from '@marketplace/entities/plan/data-access';
import { Plan } from '@marketplace/entities/plan/model';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';
import { Promotion } from '@marketplace/entities/promotion/model';

/** Finds what the slots of a page show. */
@Service()
export class SlotsStore {
  private readonly promotionsLoader = inject(PromotionLoader);
  private readonly plansLoader = inject(PlanLoader);

  promotions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    return this.promotionsLoader.list(request);
  }

  promotion(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.promotionsLoader.one(id);
  }

  plans(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Plan> | undefined> {
    return this.plansLoader.list(request);
  }

  plan(id: () => string | undefined): ResourceRef<Plan | undefined> {
    return this.plansLoader.one(id);
  }
}
