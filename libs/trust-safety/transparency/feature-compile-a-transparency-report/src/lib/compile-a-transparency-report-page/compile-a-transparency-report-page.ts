import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TransparencyStore } from '@marketplace/trust-safety/transparency/data-access';
import { STEPS } from '../compile-a-transparency-report-steps';

/** Gather a period's figures into one document. */
@Component({
  selector: 'trust-safety-compile-a-transparency-report-page',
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
  templateUrl: './compile-a-transparency-report-page.html',
})
export class CompileATransparencyReportPage {
  private readonly store = inject(TransparencyStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/transparency/compile-a-transparency-report',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compile a transparency report',
      description: 'Gather a period’s figures into one document.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compile-a-transparency-report', this.flow.answers()),
    );
  }
}
