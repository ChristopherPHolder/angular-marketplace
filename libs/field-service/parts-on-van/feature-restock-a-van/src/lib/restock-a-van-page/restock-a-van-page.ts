import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PartsOnVanStore } from '@marketplace/field-service/parts-on-van/data-access';
import { STEPS } from '../restock-a-van-steps';

/** Fill a van before its next round. */
@Component({
  selector: 'field-service-restock-a-van-page',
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
  templateUrl: './restock-a-van-page.html',
})
export class RestockAVanPage {
  private readonly store = inject(PartsOnVanStore);

  protected readonly flow = injectFormFlow(
    'field-service/parts-on-van/restock-a-van',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Restock a van',
      description: 'Fill a van before its next round.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('restock-a-van', this.flow.answers()),
    );
  }
}
