import { Component, inject, signal } from '@angular/core';
import { CasesStore } from '@marketplace/communication/cases/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { caseDraftFrom } from '../case-draft';
import { STEPS } from '../contact-us-steps';

/** A person reads it, and answers within a day. */
@Component({
  selector: 'communication-contact-us-page',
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
  templateUrl: './contact-us-page.html',
})
export class ContactUsPage {
  private readonly store = inject(CasesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'communication/cases/contact-us',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Contact us',
      description: 'A person reads it, and answers within a day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = caseDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.open(draft);
      this.createdId.set(id);
    });
  }
}
