import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemsStore } from '@marketplace/product-data/items/data-access';
import { STEPS } from '../edit-an-item-steps';
import { itemAnswers, itemChangesFrom } from '../item-answers';

/** A good name says what it is, not how great it is. */
@Component({
  selector: 'product-data-edit-an-item-page',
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
  templateUrl: './edit-an-item-page.html',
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
export class EditAnItemPage {
  private readonly store = inject(ItemsStore);

  protected readonly id = injectRouteId();

  protected readonly item = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'product-data/items/edit-an-item',
    STEPS,
    {
      start: () => (this.item.hasValue() ? itemAnswers(this.item.value()) : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Edit an item',
      description: 'A good name says what it is, not how great it is.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = itemChangesFrom(
        this.flow.answers(),
        this.item.value()?.price.currency ?? 'EUR',
      );
      this.item.set(await this.store.change(this.id(), changes));
    });
  }
}
