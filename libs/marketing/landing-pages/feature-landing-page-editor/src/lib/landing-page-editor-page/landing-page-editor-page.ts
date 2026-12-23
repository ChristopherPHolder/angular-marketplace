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
import { LandingPagesStore } from '@marketplace/marketing/landing-pages/data-access';
import { STEPS } from '../landing-page-editor-steps';
import {
  marketingCampaignAnswers,
  marketingCampaignChangesFrom,
} from '../marketing-campaign-answers';

/** One promise, one picture, one button. */
@Component({
  selector: 'marketing-landing-page-editor-page',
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
  templateUrl: './landing-page-editor-page.html',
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
export class LandingPageEditorPage {
  private readonly store = inject(LandingPagesStore);

  protected readonly id = injectRouteId();

  protected readonly marketingCampaign = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'marketing/landing-pages/landing-page-editor',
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
      title: 'Landing page editor',
      description: 'One promise, one picture, one button.',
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
