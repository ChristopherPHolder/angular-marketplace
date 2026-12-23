import { Component, inject } from '@angular/core';
import { RetentionStore } from '@marketplace/compliance/retention/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../edit-a-retention-rule-steps';

/** How long, and what happens then. */
@Component({
  selector: 'compliance-edit-a-retention-rule-page',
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
  templateUrl: './edit-a-retention-rule-page.html',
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
export class EditARetentionRulePage {
  private readonly store = inject(RetentionStore);

  protected readonly kept = this.store.settings('edit-a-retention-rule');

  protected readonly flow = injectFormFlow(
    'compliance/retention/edit-a-retention-rule',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Edit a retention rule',
      description: 'How long, and what happens then.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('edit-a-retention-rule', this.flow.answers()),
    );
  }
}
