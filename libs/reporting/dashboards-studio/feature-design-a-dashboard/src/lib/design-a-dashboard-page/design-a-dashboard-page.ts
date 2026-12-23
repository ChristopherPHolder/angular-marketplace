import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DashboardsStudioStore } from '@marketplace/reporting/dashboards-studio/data-access';
import { STEPS } from '../design-a-dashboard-steps';

/** Choose what somebody should see first. */
@Component({
  selector: 'reporting-design-a-dashboard-page',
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
  templateUrl: './design-a-dashboard-page.html',
})
export class DesignADashboardPage {
  private readonly store = inject(DashboardsStudioStore);

  protected readonly flow = injectFormFlow(
    'reporting/dashboards-studio/design-a-dashboard',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design a dashboard',
      description: 'Choose what somebody should see first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-a-dashboard', this.flow.answers()),
    );
  }
}
