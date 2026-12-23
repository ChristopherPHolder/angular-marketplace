import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DataExportsStore } from '@marketplace/reporting/data-exports/data-access';
import { STEPS } from '../request-an-export-steps';

/** Big exports run in the background. */
@Component({
  selector: 'reporting-request-an-export-page',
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
  templateUrl: './request-an-export-page.html',
})
export class RequestAnExportPage {
  private readonly store = inject(DataExportsStore);

  protected readonly flow = injectFormFlow(
    'reporting/data-exports/request-an-export',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request an export',
      description: 'Big exports run in the background.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-an-export', this.flow.answers()),
    );
  }
}
