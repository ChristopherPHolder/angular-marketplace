import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import { STEPS } from '../roll-back-a-release-steps';

/** Return to what worked, and note why. */
@Component({
  selector: 'rules-engine-roll-back-a-release-page',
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
  templateUrl: './roll-back-a-release-page.html',
})
export class RollBackAReleasePage {
  private readonly store = inject(RuleReleasesStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/rule-releases/roll-back-a-release',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Roll back a release',
      description: 'Return to what worked, and note why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('roll-back-a-release', this.flow.answers()),
    );
  }
}
