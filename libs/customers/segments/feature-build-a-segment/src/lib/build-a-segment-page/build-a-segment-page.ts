import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { SegmentsStore } from '@marketplace/customers/segments/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../build-a-segment-steps';
import { segmentDraftFrom } from '../segment-draft';

/** A name that says who is in it saves questions later. */
@Component({
  selector: 'customers-build-a-segment-page',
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
  templateUrl: './build-a-segment-page.html',
})
export class BuildASegmentPage {
  private readonly store = inject(SegmentsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'customers/segments/build-a-segment',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Build a segment',
      description: 'A name that says who is in it saves questions later.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = segmentDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
