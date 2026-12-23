import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DashboardsStudioStore } from '@marketplace/reporting/dashboards-studio/data-access';
import { STEPS } from '../share-a-dashboard-steps';

/** Give colleagues the same picture. */
@Component({
  selector: 'reporting-share-a-dashboard-page',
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
  templateUrl: './share-a-dashboard-page.html',
})
export class ShareADashboardPage {
  private readonly store = inject(DashboardsStudioStore);

  protected readonly flow = injectFormFlow(
    'reporting/dashboards-studio/share-a-dashboard',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Share a dashboard',
      description: 'Give colleagues the same picture.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('share-a-dashboard', this.flow.answers()),
    );
  }
}
