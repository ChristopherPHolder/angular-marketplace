import { Component, inject } from '@angular/core';
import { ApprovalsStore } from '@marketplace/business/approvals/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../approval-rules-steps';

/** Who has to agree, and above which amount. */
@Component({
  selector: 'business-approval-rules-page',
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
  templateUrl: './approval-rules-page.html',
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
export class ApprovalRulesPage {
  private readonly store = inject(ApprovalsStore);

  protected readonly kept = this.store.settings('approval-rules');

  protected readonly flow = injectFormFlow(
    'business/approvals/approval-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Approval rules',
      description: 'Who has to agree, and above which amount.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('approval-rules', this.flow.answers()),
    );
  }
}
