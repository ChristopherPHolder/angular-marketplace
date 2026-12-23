import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CaseLoader } from '@marketplace/entities/case/data-access';
import { Case } from '@marketplace/entities/case/model';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';

/** Finds what the exceptions of a page show. */
@Service()
export class ExceptionsStore {
  private readonly casesLoader = inject(CaseLoader);
  private readonly ordersLoader = inject(OrderLoader);

  cases(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Case> | undefined> {
    return this.casesLoader.list(request);
  }

  supportCase(id: () => string | undefined): ResourceRef<Case | undefined> {
    return this.casesLoader.one(id);
  }

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }
}
