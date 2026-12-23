import { Component, inject } from '@angular/core';
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../edit-a-cost-center-steps';

/** Name it, give it a number and an owner. */
@Component({
  selector: 'business-edit-a-cost-center-page',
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
  templateUrl: './edit-a-cost-center-page.html',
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
export class EditACostCenterPage {
  private readonly store = inject(CostCentersStore);

  protected readonly kept = this.store.settings('edit-a-cost-center');

  protected readonly flow = injectFormFlow(
    'business/cost-centers/edit-a-cost-center',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Edit a cost center',
      description: 'Name it, give it a number and an owner.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('edit-a-cost-center', this.flow.answers()),
    );
  }
}
