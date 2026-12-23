import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConfiguratorStore } from '@marketplace/quoting/configurator/data-access';
import { STEPS } from '../add-a-compatibility-rule-steps';

/** Stop combinations that cannot be built. */
@Component({
  selector: 'quoting-add-a-compatibility-rule-page',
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
  templateUrl: './add-a-compatibility-rule-page.html',
})
export class AddACompatibilityRulePage {
  private readonly store = inject(ConfiguratorStore);

  protected readonly flow = injectFormFlow(
    'quoting/configurator/add-a-compatibility-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a compatibility rule',
      description: 'Stop combinations that cannot be built.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-compatibility-rule', this.flow.answers()),
    );
  }
}
