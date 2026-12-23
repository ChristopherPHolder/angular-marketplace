import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ResourcesStore } from '@marketplace/projects/resources/data-access';
import { STEPS } from '../book-a-person-steps';

/** Reserve somebody's time for a project. */
@Component({
  selector: 'projects-book-a-person-page',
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
  templateUrl: './book-a-person-page.html',
})
export class BookAPersonPage {
  private readonly store = inject(ResourcesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'projects/resources/book-a-person',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a person',
      description: 'Reserve somebody’s time for a project.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-person', this.flow.answers(), this.userId()),
    );
  }
}
