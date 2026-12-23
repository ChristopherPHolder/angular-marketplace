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
import { ExhibitorsStore } from '@marketplace/venues/exhibitors/data-access';
import { companyAnswers, companyChangesFrom } from '../company-answers';
import { STEPS } from '../stand-planner-steps';

/** Put stands on the floor and give them to companies. */
@Component({
  selector: 'venues-stand-planner-page',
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
  templateUrl: './stand-planner-page.html',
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
export class StandPlannerPage {
  private readonly store = inject(ExhibitorsStore);

  protected readonly id = injectRouteId();

  protected readonly company = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'venues/exhibitors/stand-planner',
    STEPS,
    {
      start: () =>
        this.company.hasValue() ? companyAnswers(this.company.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Stand planner',
      description: 'Put stands on the floor and give them to companies.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = companyChangesFrom(this.flow.answers());
      this.company.set(await this.store.change(this.id(), changes));
    });
  }
}
