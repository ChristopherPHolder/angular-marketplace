import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReorderingStore } from '@marketplace/purchasing/reordering/data-access';
import { STEPS } from '../reorder-rules-steps';

/** These apply when an item has no rule of its own. */
@Component({
  selector: 'purchasing-reorder-rules-page',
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
  templateUrl: './reorder-rules-page.html',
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
export class ReorderRulesPage {
  private readonly store = inject(ReorderingStore);

  protected readonly kept = this.store.settings('reorder-rules');

  protected readonly flow = injectFormFlow(
    'purchasing/reordering/reorder-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Reorder rules',
      description: 'These apply when an item has no rule of its own.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('reorder-rules', this.flow.answers()),
    );
  }
}
