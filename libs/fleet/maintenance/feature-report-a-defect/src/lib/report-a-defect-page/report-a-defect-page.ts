import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MaintenanceStore } from '@marketplace/fleet/maintenance/data-access';
import { STEPS } from '../report-a-defect-steps';

/** Say it early, even if it seems small. */
@Component({
  selector: 'fleet-report-a-defect-page',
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
  templateUrl: './report-a-defect-page.html',
})
export class ReportADefectPage {
  private readonly store = inject(MaintenanceStore);

  protected readonly flow = injectFormFlow(
    'fleet/maintenance/report-a-defect',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a defect',
      description: 'Say it early, even if it seems small.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-defect', this.flow.answers()),
    );
  }
}
