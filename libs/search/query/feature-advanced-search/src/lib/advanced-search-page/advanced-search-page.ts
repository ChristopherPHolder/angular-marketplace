import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { QueryStore } from '@marketplace/search/query/data-access';
import { STEPS } from '../advanced-search-steps';

/** Say exactly what you want, and leave out what doesn't matter. */
@Component({
  selector: 'search-advanced-search-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  template: `<core-page-layout page="search/query/advanced-search">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Advanced search"
        intro="Say exactly what you want, and leave out what doesn’t matter."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="Here is what we found."
          (again)="flow.startAgain()"
        >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Show the results"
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
export class AdvancedSearchPage {
  private readonly store = inject(QueryStore);

  protected readonly flow = injectFormFlow(
    'search/query/advanced-search',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Advanced search',
      description:
        "Say exactly what you want, and leave out what doesn't matter.",
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('advanced-search', this.flow.answers()),
    );
  }
}
