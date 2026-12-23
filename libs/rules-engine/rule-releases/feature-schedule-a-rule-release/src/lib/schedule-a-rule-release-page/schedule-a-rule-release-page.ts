import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import { STEPS } from '../schedule-a-rule-release-steps';

/** Choose when approved rules start to count. */
@Component({
  selector: 'rules-engine-schedule-a-rule-release-page',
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
  templateUrl: './schedule-a-rule-release-page.html',
})
export class ScheduleARuleReleasePage {
  private readonly store = inject(RuleReleasesStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/rule-releases/schedule-a-rule-release',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a rule release',
      description: 'Choose when approved rules start to count.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-rule-release', this.flow.answers()),
    );
  }
}
