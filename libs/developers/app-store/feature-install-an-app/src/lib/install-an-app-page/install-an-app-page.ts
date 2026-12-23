import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import { STEPS } from '../install-an-app-steps';

/** Look at what it may see before you say yes. */
@Component({
  selector: 'developers-install-an-app-page',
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
  templateUrl: './install-an-app-page.html',
})
export class InstallAnAppPage {
  private readonly store = inject(AppStoreStore);

  protected readonly flow = injectFormFlow(
    'developers/app-store/install-an-app',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Install an app',
      description: 'Look at what it may see before you say yes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('install-an-app', this.flow.answers()),
    );
  }
}
