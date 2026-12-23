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
import { DirectoryStore } from '@marketplace/stores/directory/data-access';
import { STEPS } from '../edit-a-store-steps';
import { storeAnswers, storeChangesFrom } from '../store-answers';

/** Keep the opening hours and the phone number current. */
@Component({
  selector: 'stores-edit-a-store-page',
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
  templateUrl: './edit-a-store-page.html',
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
export class EditAStorePage {
  private readonly store = inject(DirectoryStore);

  protected readonly id = injectRouteId();

  protected readonly shop = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'stores/directory/edit-a-store',
    STEPS,
    {
      start: () =>
        this.shop.hasValue() ? storeAnswers(this.shop.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Edit a store',
      description: 'Keep the opening hours and the phone number current.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = storeChangesFrom(this.flow.answers());
      this.shop.set(await this.store.change(this.id(), changes));
    });
  }
}
