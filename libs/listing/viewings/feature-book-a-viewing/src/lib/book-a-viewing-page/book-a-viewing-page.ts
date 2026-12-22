import { Component, inject, input, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { STEPS } from '../book-a-viewing-steps';
import { bookingDraftFrom } from '../booking-draft';

/** Pick a time that suits you both. */
@Component({
  selector: 'listing-book-a-viewing-page',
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
  template: `<core-page-layout
    page="listing/viewings/book-a-viewing"
    [context]="{ listingId: listingId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Book a viewing"
        intro="Pick a time that suits you both."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="The seller has your request. We tell you once it is confirmed."
          (again)="flow.startAgain()"
        >
          <a
            dsButton
            [coreMarketLink]="'listing/viewings/viewing/' + createdId()"
            >{{ 'Have a look at it' | text }}</a
          >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Ask for this time"
          (sent)="send()"
        />
      }
    </ng-template>
  </core-page-layout>`,
  styles: `
    core-form-flow {
      display: block;
      max-inline-size: 42rem;
    }
  `,
})
export class BookAViewingPage {
  private readonly store = inject(ViewingsStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'listing/viewings/book-a-viewing',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Book a viewing',
      description: 'Pick a time that suits you both.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = bookingDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.book(draft);
      this.createdId.set(id);
    });
  }
}
