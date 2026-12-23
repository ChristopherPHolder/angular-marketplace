import { Component, inject } from '@angular/core';
import { FormsStore } from '@marketplace/content/forms/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../form-builder-steps';
import { formDraftFrom } from '../form-draft';

/** Ask only what you will really use. */
@Component({
  selector: 'content-form-builder-page',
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
  templateUrl: './form-builder-page.html',
})
export class FormBuilderPage {
  private readonly store = inject(FormsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow('content/forms/form-builder', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Form builder',
      description: 'Ask only what you will really use.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = formDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.add(draft));
  }
}
