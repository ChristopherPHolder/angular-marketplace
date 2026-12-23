import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TechniciansStore } from '@marketplace/field-service/technicians/data-access';
import { STEPS } from '../record-a-certification-steps';

/** Note a licence somebody earned. */
@Component({
  selector: 'field-service-record-a-certification-page',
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
  templateUrl: './record-a-certification-page.html',
})
export class RecordACertificationPage {
  private readonly store = inject(TechniciansStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'field-service/technicians/record-a-certification',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a certification',
      description: 'Note a licence somebody earned.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'record-a-certification',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
