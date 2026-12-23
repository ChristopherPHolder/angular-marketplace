import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RoutingRulesStore } from '@marketplace/rules-engine/routing-rules/data-access';
import { STEPS } from '../write-a-routing-rule-steps';

/** Send each case to people who can solve it. */
@Component({
  selector: 'rules-engine-write-a-routing-rule-page',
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
  templateUrl: './write-a-routing-rule-page.html',
})
export class WriteARoutingRulePage {
  private readonly store = inject(RoutingRulesStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'rules-engine/routing-rules/write-a-routing-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a routing rule',
      description: 'Send each case to people who can solve it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'write-a-routing-rule',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
