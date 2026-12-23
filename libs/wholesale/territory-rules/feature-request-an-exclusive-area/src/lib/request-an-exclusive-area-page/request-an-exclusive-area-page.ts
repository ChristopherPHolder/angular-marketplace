import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TerritoryRulesStore } from '@marketplace/wholesale/territory-rules/data-access';
import { STEPS } from '../request-an-exclusive-area-steps';

/** Ask to be the only dealer in your region. */
@Component({
  selector: 'wholesale-request-an-exclusive-area-page',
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
  templateUrl: './request-an-exclusive-area-page.html',
})
export class RequestAnExclusiveAreaPage {
  private readonly store = inject(TerritoryRulesStore);

  protected readonly flow = injectFormFlow(
    'wholesale/territory-rules/request-an-exclusive-area',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request an exclusive area',
      description: 'Ask to be the only dealer in your region.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-an-exclusive-area', this.flow.answers()),
    );
  }
}
