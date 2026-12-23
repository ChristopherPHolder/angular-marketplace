import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DataSourcesStore } from '@marketplace/reporting/data-sources/data-access';
import { STEPS } from '../add-a-dataset-steps';

/** Bring more data into reports. */
@Component({
  selector: 'reporting-add-a-dataset-page',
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
  templateUrl: './add-a-dataset-page.html',
})
export class AddADatasetPage {
  private readonly store = inject(DataSourcesStore);

  protected readonly flow = injectFormFlow(
    'reporting/data-sources/add-a-dataset',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a dataset',
      description: 'Bring more data into reports.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-dataset', this.flow.answers()),
    );
  }
}
