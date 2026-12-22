import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { PhotoSearchStore } from '@marketplace/search/photo-search/data-access';
import { STEPS } from '../search-by-photo-steps';

/** Take a photo of what you like. We look for the same shape and colour. */
@Component({
  selector: 'search-search-by-photo-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './search-by-photo-page.html',
})
export class SearchByPhotoPage {
  private readonly store = inject(PhotoSearchStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'search/photo-search/search-by-photo',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Search by photo',
      description:
        'Take a photo of what you like. We look for the same shape and colour.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('search-by-photo', this.flow.answers(), this.listingId()),
    );
  }
}
