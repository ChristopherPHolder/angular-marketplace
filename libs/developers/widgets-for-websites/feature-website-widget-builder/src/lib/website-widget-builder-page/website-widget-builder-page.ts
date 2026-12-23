import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { WidgetsForWebsitesStore } from '@marketplace/developers/widgets-for-websites/data-access';
import { STEPS } from '../website-widget-builder-steps';

/** Choose what it shows and how it looks. */
@Component({
  selector: 'developers-website-widget-builder-page',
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
  templateUrl: './website-widget-builder-page.html',
})
export class WebsiteWidgetBuilderPage {
  private readonly store = inject(WidgetsForWebsitesStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'developers/widgets-for-websites/website-widget-builder',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Website widget builder',
      description: 'Choose what it shows and how it looks.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'website-widget-builder',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
