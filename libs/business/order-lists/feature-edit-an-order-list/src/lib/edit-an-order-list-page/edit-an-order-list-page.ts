import { Component, inject } from '@angular/core';
import { OrderListsStore } from '@marketplace/business/order-lists/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  collectionAnswers,
  collectionChangesFrom,
} from '../collection-answers';
import { STEPS } from '../edit-an-order-list-steps';

/** Change its name and what it is for. */
@Component({
  selector: 'business-edit-an-order-list-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './edit-an-order-list-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class EditAnOrderListPage {
  private readonly store = inject(OrderListsStore);

  protected readonly id = injectRouteId();

  protected readonly collection = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'business/order-lists/edit-an-order-list',
    STEPS,
    {
      start: () =>
        this.collection.hasValue()
          ? collectionAnswers(this.collection.value())
          : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Edit an order list',
      description: 'Change its name and what it is for.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = collectionChangesFrom(this.flow.answers());
      this.collection.set(await this.store.change(this.id(), changes));
    });
  }
}
