import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { NumberSearchStore } from '@marketplace/search/number-search/data-access';
import { STEPS } from '../look-up-by-number-steps';

/** For a part number, a licence plate, an ISBN or an article number. */
@Component({
  selector: 'search-look-up-by-number-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  template: `<core-page-layout
    page="search/number-search/look-up-by-number"
    [context]="{ listingId: listingId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Look up by number"
        intro="For a part number, a licence plate, an ISBN or an article number."
      />
      @if (flow.isDone()) {
        <core-form-success heading="We found it." (again)="flow.startAgain()">
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Look it up"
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
export class LookUpByNumberPage {
  private readonly store = inject(NumberSearchStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'search/number-search/look-up-by-number',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Look up by number',
      description:
        'For a part number, a licence plate, an ISBN or an article number.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'look-up-by-number',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
