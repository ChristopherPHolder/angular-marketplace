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
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import { repairAnswers, repairChangesFrom } from '../repair-answers';
import { STEPS } from '../work-on-a-repair-steps';

/** Write down what you found and what it takes. */
@Component({
  selector: 'repairs-work-on-a-repair-page',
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
  templateUrl: './work-on-a-repair-page.html',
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
export class WorkOnARepairPage {
  private readonly store = inject(JobsStore);

  protected readonly id = injectRouteId();

  protected readonly repair = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'repairs/jobs/work-on-a-repair',
    STEPS,
    {
      start: () =>
        this.repair.hasValue() ? repairAnswers(this.repair.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Work on a repair',
      description: 'Write down what you found and what it takes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = repairChangesFrom(this.flow.answers(), 'EUR');
      this.repair.set(await this.store.change(this.id(), changes));
    });
  }
}
