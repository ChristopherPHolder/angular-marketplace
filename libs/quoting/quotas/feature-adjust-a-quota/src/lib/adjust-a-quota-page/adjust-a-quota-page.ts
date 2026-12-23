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
import { QuotasStore } from '@marketplace/quoting/quotas/data-access';
import { STEPS } from '../adjust-a-quota-steps';
import { goalAnswers, goalChangesFrom } from '../goal-answers';

/** Change a target when the territory changes. */
@Component({
  selector: 'quoting-adjust-a-quota-page',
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
  templateUrl: './adjust-a-quota-page.html',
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
export class AdjustAQuotaPage {
  private readonly store = inject(QuotasStore);

  protected readonly id = injectRouteId();

  protected readonly goal = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'quoting/quotas/adjust-a-quota',
    STEPS,
    {
      start: () => (this.goal.hasValue() ? goalAnswers(this.goal.value()) : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a quota',
      description: 'Change a target when the territory changes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = goalChangesFrom(this.flow.answers());
      this.goal.set(await this.store.change(this.id(), changes));
    });
  }
}
