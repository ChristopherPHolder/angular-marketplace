import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';
import { STEPS } from '../define-when-to-notify-steps';

/** Write less, but at the right moment. */
@Component({
  selector: 'rules-engine-define-when-to-notify-page',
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
  templateUrl: './define-when-to-notify-page.html',
})
export class DefineWhenToNotifyPage {
  private readonly store = inject(NotificationsLogicStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/notifications-logic/define-when-to-notify',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Define when to notify',
      description: 'Write less, but at the right moment.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('define-when-to-notify', this.flow.answers()),
    );
  }
}
