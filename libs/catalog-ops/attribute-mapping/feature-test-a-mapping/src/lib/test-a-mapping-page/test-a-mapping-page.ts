import { Component, inject } from '@angular/core';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../test-a-mapping-steps';

/** Try a sample before it changes real data. */
@Component({
  selector: 'catalog-ops-test-a-mapping-page',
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
  templateUrl: './test-a-mapping-page.html',
})
export class TestAMappingPage {
  private readonly store = inject(AttributeMappingStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/attribute-mapping/test-a-mapping',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Test a mapping',
      description: 'Try a sample before it changes real data.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('test-a-mapping', this.flow.answers()),
    );
  }
}
