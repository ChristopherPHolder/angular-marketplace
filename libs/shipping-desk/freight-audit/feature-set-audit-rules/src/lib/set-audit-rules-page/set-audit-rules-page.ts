import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FreightAuditStore } from '@marketplace/shipping-desk/freight-audit/data-access';
import { STEPS } from '../set-audit-rules-steps';

/** Let the machine find the odd lines. */
@Component({
  selector: 'shipping-desk-set-audit-rules-page',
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
  templateUrl: './set-audit-rules-page.html',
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
export class SetAuditRulesPage {
  private readonly store = inject(FreightAuditStore);

  protected readonly kept = this.store.settings('set-audit-rules');

  protected readonly flow = injectFormFlow(
    'shipping-desk/freight-audit/set-audit-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set audit rules',
      description: 'Let the machine find the odd lines.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-audit-rules', this.flow.answers()),
    );
  }
}
