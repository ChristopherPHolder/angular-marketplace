import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DataSourcesStore } from '@marketplace/reporting/data-sources/data-access';
import { STEPS } from '../join-two-datasets-steps';

/** Combine them on a field both share. */
@Component({
  selector: 'reporting-join-two-datasets-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './join-two-datasets-page.html',
})
export class JoinTwoDatasetsPage {
  private readonly store = inject(DataSourcesStore);

  protected readonly flow = injectFormFlow(
    'reporting/data-sources/join-two-datasets',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Join two datasets',
      description: 'Combine them on a field both share.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('join-two-datasets', this.flow.answers()),
    );
  }
}
