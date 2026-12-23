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
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { STEPS } from '../describe-a-lot-steps';
import { lotAnswers, lotChangesFrom } from '../lot-answers';

/** Write what a bidder needs to know. */
@Component({
  selector: 'saleroom-describe-a-lot-page',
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
  templateUrl: './describe-a-lot-page.html',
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
export class DescribeALotPage {
  private readonly store = inject(LotsStore);

  protected readonly id = injectRouteId();

  protected readonly lot = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'saleroom/lots/describe-a-lot',
    STEPS,
    {
      start: () => (this.lot.hasValue() ? lotAnswers(this.lot.value()) : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Describe a lot',
      description: 'Write what a bidder needs to know.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = lotChangesFrom(
        this.flow.answers(),
        this.lot.value()?.estimate.currency ?? 'EUR',
      );
      this.lot.set(await this.store.change(this.id(), changes));
    });
  }
}
