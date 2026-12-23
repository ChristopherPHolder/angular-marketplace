import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/sustainability/home/data-access';
import { goalDraftFrom } from '../goal-draft';
import { STEPS } from '../start-an-initiative-steps';

/** Name what you want to reduce, and by when. */
@Component({
  selector: 'sustainability-start-an-initiative-page',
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
  templateUrl: './start-an-initiative-page.html',
})
export class StartAnInitiativePage {
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'sustainability/home/start-an-initiative',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Start an initiative',
      description: 'Name what you want to reduce, and by when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = goalDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
