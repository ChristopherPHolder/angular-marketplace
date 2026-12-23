import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ErpStore } from '@marketplace/integrations/erp/data-access';
import { STEPS } from '../configure-order-posting-steps';

/** Say when an order reaches the ledger. */
@Component({
  selector: 'integrations-configure-order-posting-page',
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
  templateUrl: './configure-order-posting-page.html',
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
export class ConfigureOrderPostingPage {
  private readonly store = inject(ErpStore);

  protected readonly kept = this.store.settings('configure-order-posting');

  protected readonly flow = injectFormFlow(
    'integrations/erp/configure-order-posting',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Configure order posting',
      description: 'Say when an order reaches the ledger.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('configure-order-posting', this.flow.answers()),
    );
  }
}
