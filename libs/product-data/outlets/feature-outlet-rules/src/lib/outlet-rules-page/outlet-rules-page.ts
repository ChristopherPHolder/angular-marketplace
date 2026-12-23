import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OutletsStore } from '@marketplace/product-data/outlets/data-access';
import { STEPS } from '../outlet-rules-steps';

/** Rules keep unfinished items out of the shop. */
@Component({
  selector: 'product-data-outlet-rules-page',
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
  templateUrl: './outlet-rules-page.html',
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
export class OutletRulesPage {
  private readonly store = inject(OutletsStore);

  protected readonly kept = this.store.settings('outlet-rules');

  protected readonly flow = injectFormFlow(
    'product-data/outlets/outlet-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Outlet rules',
      description: 'Rules keep unfinished items out of the shop.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('outlet-rules', this.flow.answers()),
    );
  }
}
