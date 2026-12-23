import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { NewslettersStore } from '@marketplace/marketing/newsletters/data-access';
import { messageTemplateDraftFrom } from '../message-template-draft';
import { STEPS } from '../write-a-newsletter-steps';

/** Write to one person, even if thousands read it. */
@Component({
  selector: 'marketing-write-a-newsletter-page',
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
  templateUrl: './write-a-newsletter-page.html',
})
export class WriteANewsletterPage {
  private readonly store = inject(NewslettersStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'marketing/newsletters/write-a-newsletter',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Write a newsletter',
      description: 'Write to one person, even if thousands read it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = messageTemplateDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
