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
import { CustomerJourneysStore } from '@marketplace/marketing/customer-journeys/data-access';
import { STEPS } from '../journey-canvas-steps';
import {
  marketingCampaignAnswers,
  marketingCampaignChangesFrom,
} from '../marketing-campaign-answers';

/** What starts it, what is sent, and when it stops. */
@Component({
  selector: 'marketing-journey-canvas-page',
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
  templateUrl: './journey-canvas-page.html',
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
export class JourneyCanvasPage {
  private readonly store = inject(CustomerJourneysStore);

  protected readonly id = injectRouteId();

  protected readonly marketingCampaign = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'marketing/customer-journeys/journey-canvas',
    STEPS,
    {
      start: () =>
        this.marketingCampaign.hasValue()
          ? marketingCampaignAnswers(this.marketingCampaign.value())
          : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Journey canvas',
      description: 'What starts it, what is sent, and when it stops.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = marketingCampaignChangesFrom(
        this.flow.answers(),
        this.marketingCampaign.value()?.budget.currency ?? 'EUR',
      );
      this.marketingCampaign.set(await this.store.change(this.id(), changes));
    });
  }
}
