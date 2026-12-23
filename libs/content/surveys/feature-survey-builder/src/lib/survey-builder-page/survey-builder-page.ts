import { Component, inject } from '@angular/core';
import { SurveysStore } from '@marketplace/content/surveys/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { formDraftFrom } from '../form-draft';
import { STEPS } from '../survey-builder-steps';

/** Few questions get more answers than many. */
@Component({
  selector: 'content-survey-builder-page',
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
  templateUrl: './survey-builder-page.html',
})
export class SurveyBuilderPage {
  private readonly store = inject(SurveysStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'content/surveys/survey-builder',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Survey builder',
      description: 'Few questions get more answers than many.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = formDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.add(draft));
  }
}
