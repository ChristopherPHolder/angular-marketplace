import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SiteSurveysStore } from '@marketplace/field-service/site-surveys/data-access';
import { STEPS } from '../fill-in-a-site-survey-steps';

/** Note what the installer will need to know. */
@Component({
  selector: 'field-service-fill-in-a-site-survey-page',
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
  templateUrl: './fill-in-a-site-survey-page.html',
})
export class FillInASiteSurveyPage {
  private readonly store = inject(SiteSurveysStore);

  protected readonly flow = injectFormFlow(
    'field-service/site-surveys/fill-in-a-site-survey',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Fill in a site survey',
      description: 'Note what the installer will need to know.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('fill-in-a-site-survey', this.flow.answers()),
    );
  }
}
