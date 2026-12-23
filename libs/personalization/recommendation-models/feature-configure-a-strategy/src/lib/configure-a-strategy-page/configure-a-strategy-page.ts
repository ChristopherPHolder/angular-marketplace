import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RecommendationModelsStore } from '@marketplace/personalization/recommendation-models/data-access';
import { STEPS } from '../configure-a-strategy-steps';

/** Mix similarity, popularity and fresh finds. */
@Component({
  selector: 'personalization-configure-a-strategy-page',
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
  templateUrl: './configure-a-strategy-page.html',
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
export class ConfigureAStrategyPage {
  private readonly store = inject(RecommendationModelsStore);

  protected readonly kept = this.store.settings('configure-a-strategy');

  protected readonly flow = injectFormFlow(
    'personalization/recommendation-models/configure-a-strategy',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Configure a strategy',
      description: 'Mix similarity, popularity and fresh finds.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('configure-a-strategy', this.flow.answers()),
    );
  }
}
