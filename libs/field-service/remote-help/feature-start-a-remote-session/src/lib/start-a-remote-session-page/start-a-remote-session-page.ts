import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RemoteHelpStore } from '@marketplace/field-service/remote-help/data-access';
import { STEPS } from '../start-a-remote-session-steps';

/** Look through their camera and talk them through it. */
@Component({
  selector: 'field-service-start-a-remote-session-page',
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
  templateUrl: './start-a-remote-session-page.html',
})
export class StartARemoteSessionPage {
  private readonly store = inject(RemoteHelpStore);

  protected readonly flow = injectFormFlow(
    'field-service/remote-help/start-a-remote-session',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Start a remote session',
      description: 'Look through their camera and talk them through it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('start-a-remote-session', this.flow.answers()),
    );
  }
}
