import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AudienceStore } from '@marketplace/live/audience/data-access';
import { STEPS } from '../audience-vote-steps';

/** Say what you want to see next. */
@Component({
  selector: 'live-audience-vote-page',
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
  templateUrl: './audience-vote-page.html',
})
export class AudienceVotePage {
  private readonly store = inject(AudienceStore);

  protected readonly flow = injectFormFlow(
    'live/audience/audience-vote',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Audience vote',
      description: 'Say what you want to see next.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('audience-vote', this.flow.answers()),
    );
  }
}
