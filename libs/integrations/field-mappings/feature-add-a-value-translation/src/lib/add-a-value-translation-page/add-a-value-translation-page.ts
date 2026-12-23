import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FieldMappingsStore } from '@marketplace/integrations/field-mappings/data-access';
import { STEPS } from '../add-a-value-translation-steps';

/** Their "XL" may be our "Extra large". */
@Component({
  selector: 'integrations-add-a-value-translation-page',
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
  templateUrl: './add-a-value-translation-page.html',
})
export class AddAValueTranslationPage {
  private readonly store = inject(FieldMappingsStore);

  protected readonly flow = injectFormFlow(
    'integrations/field-mappings/add-a-value-translation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a value translation',
      description: 'Their "XL" may be our "Extra large".',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-value-translation', this.flow.answers()),
    );
  }
}
