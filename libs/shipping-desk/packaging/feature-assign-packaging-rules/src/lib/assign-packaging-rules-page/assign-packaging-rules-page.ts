import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PackagingStore } from '@marketplace/shipping-desk/packaging/data-access';
import { STEPS } from '../assign-packaging-rules-steps';

/** Suggest the box before someone guesses. */
@Component({
  selector: 'shipping-desk-assign-packaging-rules-page',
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
  templateUrl: './assign-packaging-rules-page.html',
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
export class AssignPackagingRulesPage {
  private readonly store = inject(PackagingStore);

  protected readonly kept = this.store.settings('assign-packaging-rules');

  protected readonly flow = injectFormFlow(
    'shipping-desk/packaging/assign-packaging-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Assign packaging rules',
      description: 'Suggest the box before someone guesses.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('assign-packaging-rules', this.flow.answers()),
    );
  }
}
