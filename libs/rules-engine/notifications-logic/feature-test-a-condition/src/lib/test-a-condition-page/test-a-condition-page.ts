import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';
import { STEPS } from '../test-a-condition-steps';

/** See who would get a message before anyone does. */
@Component({
  selector: 'rules-engine-test-a-condition-page',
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
  templateUrl: './test-a-condition-page.html',
})
export class TestAConditionPage {
  private readonly store = inject(NotificationsLogicStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/notifications-logic/test-a-condition',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Test a condition',
      description: 'See who would get a message before anyone does.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('test-a-condition', this.flow.answers()),
    );
  }
}
