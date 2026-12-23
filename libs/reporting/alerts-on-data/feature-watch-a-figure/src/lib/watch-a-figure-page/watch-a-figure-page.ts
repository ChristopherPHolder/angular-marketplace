import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import { STEPS } from '../watch-a-figure-steps';

/** No more checking by hand. */
@Component({
  selector: 'reporting-watch-a-figure-page',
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
  templateUrl: './watch-a-figure-page.html',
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
export class WatchAFigurePage {
  private readonly store = inject(AlertsOnDataStore);

  protected readonly kept = this.store.settings('watch-a-figure');

  protected readonly flow = injectFormFlow(
    'reporting/alerts-on-data/watch-a-figure',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Watch a figure',
      description: 'No more checking by hand.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('watch-a-figure', this.flow.answers()),
    );
  }
}
