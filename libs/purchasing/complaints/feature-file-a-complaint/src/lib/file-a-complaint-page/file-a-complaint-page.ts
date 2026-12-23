import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ComplaintsStore } from '@marketplace/purchasing/complaints/data-access';
import { caseDraftFrom } from '../case-draft';
import { STEPS } from '../file-a-complaint-steps';

/** Say what happened and what you expect. */
@Component({
  selector: 'purchasing-file-a-complaint-page',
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
  templateUrl: './file-a-complaint-page.html',
})
export class FileAComplaintPage {
  private readonly store = inject(ComplaintsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'purchasing/complaints/file-a-complaint',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'File a complaint',
      description: 'Say what happened and what you expect.',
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
