import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { SourcesStore } from '@marketplace/studio/sources/data-access';
import { STEPS } from '../connect-a-source-steps';
import { sourceConnectionDraftFrom } from '../source-connection-draft';

/** We test it before anything appears on your market. */
@Component({
  selector: 'studio-connect-a-source-page',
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
  templateUrl: './connect-a-source-page.html',
})
export class ConnectASourcePage {
  private readonly store = inject(SourcesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'studio/sources/connect-a-source',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Connect a source',
      description: 'We test it before anything appears on your market.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = sourceConnectionDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.connect(draft);
      this.createdId.set(id);
    });
  }
}
