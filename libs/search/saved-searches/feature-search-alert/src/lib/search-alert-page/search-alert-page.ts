import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { SavedSearchesStore } from '@marketplace/search/saved-searches/data-access';
import { STEPS } from '../search-alert-steps';

/** Choose how soon you want to hear about new matches. */
@Component({
  selector: 'search-search-alert-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './search-alert-page.html',
  styles: `
    core-form-flow,
    ds-skeleton-group {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class SearchAlertPage {
  private readonly store = inject(SavedSearchesStore);

  protected readonly kept = this.store.settings('search-alert');

  protected readonly flow = injectFormFlow(
    'search/saved-searches/search-alert',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Search alert',
      description: 'Choose how soon you want to hear about new matches.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('search-alert', this.flow.answers()),
    );
  }
}
