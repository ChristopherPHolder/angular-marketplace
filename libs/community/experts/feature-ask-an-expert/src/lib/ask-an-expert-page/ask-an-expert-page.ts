import { Component, inject, input, signal } from '@angular/core';
import { ExpertsStore } from '@marketplace/community/experts/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../ask-an-expert-steps';
import { questionDraftFrom } from '../question-draft';

/** Somebody who does this for a living answers you. */
@Component({
  selector: 'community-ask-an-expert-page',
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
  templateUrl: './ask-an-expert-page.html',
})
export class AskAnExpertPage {
  private readonly store = inject(ExpertsStore);
  private readonly session = inject(Session);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'community/experts/ask-an-expert',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Ask an expert',
      description: 'Somebody who does this for a living answers you.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = questionDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.ask(draft);
      this.createdId.set(id);
    });
  }
}
