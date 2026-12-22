import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ChatSearchStore } from '@marketplace/search/chat-search/data-access';
import { STEPS } from '../describe-what-you-want-steps';

/** Write it the way you would say it to a friend. We turn it into a search. */
@Component({
  selector: 'search-describe-what-you-want-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  template: `<core-page-layout
    page="search/chat-search/describe-what-you-want"
    [context]="{ listingId: listingId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Describe what you want"
        intro="Write it the way you would say it to a friend. We turn it into a search."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="We are looking. Here is what comes closest."
          (again)="flow.startAgain()"
        >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Look for it"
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
export class DescribeWhatYouWantPage {
  private readonly store = inject(ChatSearchStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'search/chat-search/describe-what-you-want',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Describe what you want',
      description:
        'Write it the way you would say it to a friend. We turn it into a search.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'describe-what-you-want',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
