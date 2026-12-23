import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SiteSurveysStore } from '@marketplace/field-service/site-surveys/data-access';
import { STEPS } from '../attach-site-photos-steps';

/** Pictures tell the installer what words cannot. */
@Component({
  selector: 'field-service-attach-site-photos-page',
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
  templateUrl: './attach-site-photos-page.html',
})
export class AttachSitePhotosPage {
  private readonly store = inject(SiteSurveysStore);

  protected readonly flow = injectFormFlow(
    'field-service/site-surveys/attach-site-photos',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Attach site photos',
      description: 'Pictures tell the installer what words cannot.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('attach-site-photos', this.flow.answers()),
    );
  }
}
