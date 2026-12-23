import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SingleSignOnStore } from '@marketplace/identity/single-sign-on/data-access';
import { STEPS } from '../map-sign-on-claims-steps';

/** Turn what the provider says into name, mail and role. */
@Component({
  selector: 'identity-map-sign-on-claims-page',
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
  templateUrl: './map-sign-on-claims-page.html',
})
export class MapSignOnClaimsPage {
  private readonly store = inject(SingleSignOnStore);

  protected readonly flow = injectFormFlow(
    'identity/single-sign-on/map-sign-on-claims',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Map sign-on claims',
      description: 'Turn what the provider says into name, mail and role.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('map-sign-on-claims', this.flow.answers()),
    );
  }
}
